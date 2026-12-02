@echo off
chcp 65001 >nul
echo Moviendo tus fotos y videos a la carpeta public...
if not exist public mkdir public
for %%D in (Rines estructuras QR nube misak huecos BLENDER IA unity wordpress bancolombia redes bd raeecopoints coomeva club-lectura) do (
  if exist "%%D" (
    xcopy "%%D" "public\%%D" /E /I /Y >nul
    rmdir /S /Q "%%D"
  )
)
for %%F in (Foto.png portada1.png) do (
  if exist "%%F" move /Y "%%F" "public\%%F" >nul
)
if not exist _anterior mkdir _anterior
if exist style.css move /Y style.css _anterior\ >nul
if exist script.js move /Y script.js _anterior\ >nul
echo.
echo Listo. Ya puedes cerrar esta ventana.
pause
