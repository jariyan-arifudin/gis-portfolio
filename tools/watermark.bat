@echo off
rem Klik dua kali file ini (Windows). Memberi watermark pada semua gambar di assets\img\certs (sertifikat dan pelatihan) dan assets\img\archive (Arsip Peta, lebih tipis)
rem yang belum bertanda. Hasil: PNG dengan nama yang sama. Gambar asli sebaiknya disalin dulu ke folder lain sebagai cadangan.
cd /d "%~dp0\.."
python -m pip install --quiet Pillow
python tools\watermark.py --inplace assets\img\certs assets\img\archive
echo.
echo Selesai. Buka kembali situs dan tekan Ctrl+F5.
pause
