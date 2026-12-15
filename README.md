Ejercicio 1 - Script de Pruebas de Carga 
================================================================================

1. VERSIONES DE TECNOLOGIAS UTILIZADAS
--------------------------------------------------------------------------------
- Sistema Operativo : Windows (64-bit)
- Apache JMeter     : 5.6.3
- Java (JDK/JRE)    : 21
- Git               : 2.56.1.windows.2

2. ESTRUCTURA DEL REPOSITORIO
--------------------------------------------------------------------------------
- DataUser.csv     : Archivo CSV con los datos parametrizados (user,passwd).
- Usuarios.jmx     : Plan de pruebas de carga configurado en Apache JMeter.
- resultados.jtl   : Archivo de resultados de ejecución previa.
- resultados2.jtl  : Archivo de resultados de la ejecución final.
- reporte_html     : Reporte HTML interactivo generado por JMeter (index.html).(PREVIO)
- reporte2_html    : Reporte HTML interactivo generado por JMeter (index.html).(FINAL)
- readme.txt               : Instrucciones paso a paso de ejecución y versiones.
- conclusiones.txt         : Hallazgos, métricas obtenidas y conclusiones del ejercicio.

3. REQUISITOS PREVIOS
--------------------------------------------------------------------------------
1) Tener instalado Java (JDK 11+) y Apache JMeter 5.6.3.
2) Contar con conexión a internet activa hacia https://fakestoreapi.com/auth/login.
3) Verificar que el archivo data/DataUser.csv exista y conserve la codificación UTF-8
   sin espacios extra alrededor de la coma.

4. INSTRUCCIONES PASO A PASO DE EJECUCION
--------------------------------------------------------------------------------
Paso 1: Clonar el repositorio publico en tu equipo:
  git clone <URL_DE_TU_REPOSITORIO_PUBLICO>
  cd <NOMBRE_DE_LA_CARPETA_DEL_REPOSITORIO>

Paso 2: Verificar que la ruta de CSV Data Set Config dentro de scripts/Usuarios.jmx
apunte de forma relativa a ../data/DataUser.csv (cuando se ejecuta desde la carpeta
scripts). Si se abre en GUI de JMeter, guardar los cambios antes de ejecutar.

Paso 3: Ejecutar la prueba en modo no-GUI (CLI) desde la carpeta "scripts":
  cd scripts
  jmeter -n -t Usuarios.jmx -l ../ejecucion_nueva.jtl -e -o ../dashboard_nuevo

  (Nota en Windows PowerShell: si estas en la carpeta /bin de JMeter, usa
   .\jmeter.bat -n -t "RUTA\Usuarios.jmx" -l "RUTA\ejecucion_nueva.jtl" -e -o "RUTA\dashboard_nuevo".
   Asegúrate de que la carpeta de salida -o no exista previamente.)

Alternativa desde la interfaz grafica (GUI) de JMeter:
- Abrir scripts/Usuarios.jmx en JMeter 5.6.3.
- Guardar los resultados en un archivo .jtl o .csv y ejecutar la prueba.
- Ir al menu Tools -> Generate HTML report, seleccionar el archivo de resultados,
  el archivo bin/user.properties y una carpeta de salida vacía, y pulsar Generate report.

Paso 4: Revisar los resultados abriendo index.html dentro de la carpeta del
dashboard generado en un navegador web y verificar:
- Throughput (Transactions/s) >= 20.0
- Tiempo de respuesta <= 1500 ms (1,5 segundos)
- Error % < 3.00%
