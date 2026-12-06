from apps.music.api.pagination.artist import ArtistListPagination
from apps.music.api.serializers.artist import (ArtistCreateSerializer,
                                               ArtistDetailSerializer,
                                               ArtistListSerializer)
from apps.music.models.artist import Artist
from apps.music.models.track import Track
from django.db.models import Prefetch
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import extend_schema
from rest_framework import generics, status
from rest_framework.filters import OrderingFilter, SearchFilter
from rest_framework.response import Response


@extend_schema(tags=["Music Catalog - Artists"])
class ArtistListView(generics.ListCreateAPIView):
    queryset = Artist.objects.all().prefetch_related("genres")

    filter_backends = [
        DjangoFilterBackend,
        SearchFilter,
        OrderingFilter,
    ]

    filterset_fields = ["genres"]
    search_fields = ["name"]
    ordering_fields = ["genres", "followers", "name"]

    def get_serializer_class(self):
        if self.request.method == "POST":
            return ArtistCreateSerializer

        return ArtistListSerializer


@extend_schema(tags=["Music Catalog - Artists"])
class ArtistDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ArtistDetailSerializer

    lookup_field = "public_id"

    def get_queryset(self):
        return Artist.objects.prefetch_related(
            "genres",
            "albums",
            Prefetch(
                "tracks",
                queryset=Track.objects.select_related("album").order_by("-plays_count"),
                to_attr="prefetched_popular_tracks",
            ),
        )
