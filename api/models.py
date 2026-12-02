from django.db import models

class Kost(models.Model):
    nama = models.CharField(max_length=100)
    alamat = models.TextField()
    harga = models.IntegerField()
    tersedia = models.BooleanField(default=True)

    def __str__(self):
        return self.nama
