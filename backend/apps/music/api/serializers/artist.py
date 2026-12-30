from apps.music.api.serializers.auxiliary_serializers import (
    AlbumShortInfoSerializer,
    TrackShortInfoSerializer,
)
from apps.music.api.serializers.genre import GenreTypeSerializer
from apps.music.models.artist import Artist
from apps.music.models.genre import Genre
from apps.music.models.track import Track
from rest_framework import serializers


class ArtistListSerializer(serializers.ModelSerializer):
    genres = GenreTypeSerializer(many=True, read_only=True)

    class Meta:
        model = Artist
        fields = ["public_id", "name", "genres", "avatar"]


class ArtistCreateSerializer(serializers.ModelSerializer):
    genres = serializers.PrimaryKeyRelatedField(many=True, queryset=Genre.objects.all())

    class Meta:
        model = Artist
        fields = [
            "public_id",
            "name",
            "foundation_date",
            "genres",
            "avatar",
            "background",
        ]


class ArtistDetailSerializer(serializers.ModelSerializer):
    genres = GenreTypeSerializer(many=True, read_only=True)
    albums = AlbumShortInfoSerializer(many=True, read_only=True)
    popular_tracks = serializers.SerializerMethodField()

    class Meta:
        model = Artist
        fields = [
            "public_id",
            "name",
            "foundation_date",
            "followers",
            "avatar",
            "background",
            "genres",
            "albums",
            "popular_tracks",
        ]

        read_only_fields = ["followers"]

    def get_popular_tracks(self, obj):
        tracks = getattr(obj, "prefetched_popular_tracks", None)
        if tracks is None:
            tracks = obj.tracks.select_related("album").order_by("-plays_count")

        return TrackShortInfoSerializer(tracks[:10], many=True).data
