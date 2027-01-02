from apps.music.api.serializers.auxiliary_serializers import (
    AlbumShortInfoSerializer,
    ArtistNameSerializer,
)
from apps.music.api.serializers.genre import GenreTypeSerializer
from apps.music.models.artist import Artist
from apps.music.models.track import Track
from apps.music.services.validation import validate_audio_file
from rest_framework import serializers


class BaseTrackReadSerializer(serializers.ModelSerializer):
    artists = ArtistNameSerializer(many=True, read_only=True)
    album = AlbumShortInfoSerializer(read_only=True)
    track_avatar = serializers.ImageField(source="album.cover", read_only=True)


class TrackListSerializer(BaseTrackReadSerializer):
    class Meta:
        model = Track
        fields = [
            "public_id",
            "title",
            "artists",
            "album",
            "track_avatar",
            "plays_count",
            "duration_ms",
        ]


class TrackDetailSerializer(BaseTrackReadSerializer):
    genres = GenreTypeSerializer(many=True, read_only=True)

    class Meta:
        model = Track
        fields = [
            "public_id",
            "title",
            "artists",
            "album",
            "genres",
            "track_avatar",
            "plays_count",
            "track_position",
            "duration_ms",
        ]
        read_only_fields = ["duration_ms", "plays_count"]


class TrackCreateSerializer(serializers.ModelSerializer):
    artists = serializers.PrimaryKeyRelatedField(
        many=True, queryset=Artist.objects.all()
    )

    class Meta:
        model = Track
        fields = [
            "public_id",
            "title",
            "artists",
            "album",
            "audio_file",
            "genres",
            "release_date",
        ]
        read_only_fields = ["public_id"]

    def validate_audio_file(self, file):
        return validate_audio_file(file)

    def create(self, validated_data):
        audio_file = validated_data.get("audio_file")
        if audio_file and hasattr(audio_file, "extracted_duration_ms"):
            validated_data["duration_ms"] = audio_file.extracted_duration_ms

        return super().create(validated_data)
