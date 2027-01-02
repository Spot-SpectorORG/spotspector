from apps.music.api.serializers.genre import GenreListCreateSerializer
from apps.music.models.genre import Genre
from django_filters.rest_framework import DjangoFilterBackend
from drf_spectacular.utils import extend_schema
from rest_framework import generics
from rest_framework.filters import OrderingFilter, SearchFilter


@extend_schema(tags=["Music Catalog - Genres"])
class GenreListView(generics.ListCreateAPIView):
    queryset = Genre.objects.all().order_by("-pk")
    serializer_class = GenreListCreateSerializer

    filter_backends = [
        DjangoFilterBackend,
        SearchFilter,
        OrderingFilter,
    ]

    filterset_fields = ["name"]
    search_fields = ["name"]
    ordering_fields = ["name"]
