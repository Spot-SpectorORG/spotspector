from apps.music.models.album import Album
from apps.music.models.artist import Artist
from apps.music.models.track import Track
from rest_framework import serializers


class ArtistNameSerializer(serializers.ModelSerializer):
    class Meta:
        model = Artist
        fields = ["public_id", "name"]


class AlbumShortInfoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Album
        fields = ["public_id", "title", "release_date"]


class TrackShortInfoSerializer(serializers.ModelSerializer):
    album = AlbumShortInfoSerializer(read_only=True)

    class Meta:
        model = Track
        fields = ["public_id", "title", "album", "plays_count", "duration_ms"]
