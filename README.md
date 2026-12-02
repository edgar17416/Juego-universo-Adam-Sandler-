=====================================================================
 UNIVERSO ADAM SANDLER  -  Juego web orientado a objetos (MVC)
=====================================================================

ENLACES
-------
Repositorio en GitHub : https://github.com/Edgar17416/universo-adam-sandler
Proyecto desplegado   : https://edgar17416.github.io/universo-adam-sandler/

CÓMO CORRERLO
-------------
Abrir index.html en cualquier navegador (no necesita servidor ni instalación)
o abrir el enlace del proyecto desplegado.

Lenguaje: JavaScript (ES6 con clases), HTML y CSS. Programación orientada a
objetos, arquitectura MVC, una clase por archivo.

CUENTAS
-------
Administrador de prueba: admin / admin123
Los jugadores se registran desde la pantalla de inicio.
Los datos se guardan en el localStorage del navegador. El pago es simulado.

ESTRUCTURA (MVC, una clase por archivo)
---------------------------------------
index.html
css/style.css
diagramas/        diagrama_casos_de_uso (.png/.svg) y diagrama_clases (.png/.svg)
js/main.js        punto de entrada
js/model/         MODELO (10 clases)
js/view/          VISTA
js/view/minigames/ minijuegos (parte de la vista)
js/controller/    CONTROLADOR (5 clases)

CASOS DE USO (5) Y SU CONTROLADOR
---------------------------------
CU001 Iniciar sesión          Jugador, Admin   AuthController   (js/controller/AuthController.js)
CU002 Explorar películas      Jugador          GameController   (js/controller/GameController.js)
CU003 Guardar partida         Jugador          GameController   (incluido por CU002: <<include>>)
CU004 Desbloquear personajes  Jugador          StoreController  (js/controller/StoreController.js)
CU005 Administrar contenido   Admin            AdminController  (js/controller/AdminController.js)

Clase controladora que arma la aplicación (no es de un caso de uso):
AppController (js/controller/AppController.js).

CLASES DEL MODELO (10)  -  js/model/
------------------------------------
1.  User            (clase abstracta)
2.  Player          (hereda de User)
3.  AdminUser       (hereda de User)
4.  Character
5.  Scenario
6.  IPayable        (interfaz)
7.  CardPayment     (implementa IPayable)
8.  PayPalPayment   (implementa IPayable)
9.  CoinPayment     (implementa IPayable)
10. GameRepository  (Singleton / Repository / sujeto del Observer)

CLASES DEL CONTROLADOR (5)  -  js/controller/
---------------------------------------------
AppController, AuthController, GameController, StoreController, AdminController

CLASES DE LA VISTA  -  js/view/
-------------------------------
AppView, LoginView, PlayView, CharactersView, PaymentView, AdminView,
ToastView, SpriteRenderer, Html, WebGLBackground, IObserver (interfaz),
Minigame (abstracta) y sus 5 subclases: ClickMinigame, GolfMinigame,
QuizMinigame, RunMinigame, WhackMinigame.

CLASES ABSTRACTAS
-----------------
- User      (js/model/User.js): no se puede instanciar; obliga a las
            subclases a definir role y homeTab.
- Minigame  (js/view/minigames/Minigame.js): no se puede instanciar; obliga
            a las subclases a implementar setup().
En ambas, el constructor lanza un error si se intenta hacer new de la clase
abstracta (new.target === Clase).

INTERFACES
----------
JavaScript no tiene la palabra "interface"; se simulan con una clase que no
se puede instanciar y cuyos métodos lanzan error si no se implementan.
- IPayable  (js/model/IPayable.js): id, needsInput, label(), isAvailable(),
            pay(). Implementada por CardPayment, PayPalPayment y CoinPayment.
- IObserver (js/view/IObserver.js): update(). Implementada por AppView.

PATRONES DE DISEÑO
------------------
1. MVC (arquitectura): modelo = datos y reglas; vista = pantallas; los
   controladores reciben las acciones y actualizan el modelo.
2. Singleton: GameRepository.getInstance() garantiza una sola instancia
   del repositorio de datos.
3. Repository: GameRepository es el único punto de acceso al localStorage.
4. Observer: GameRepository (sujeto) notifica con notify(); AppView
   (IObserver) se suscribe y se redibuja con update().
5. Strategy: los métodos de pago (CardPayment, PayPalPayment, CoinPayment
   via IPayable) y los minijuegos (subclases de Minigame) son
   comportamientos intercambiables.
6. Template Method: Minigame.run() define el esqueleto (setup() + reloj) y
   cada subclase implementa setup() y opcionalmente teardown().
7. Factory Method: Minigame.create(kind, arena, ctrl) elige qué minijuego
   crear; User.fromJSON(name, data) elige entre Player y AdminUser.

WEBGL
-----
js/view/WebGLBackground.js dibuja el fondo animado (tablero ondulante) con un
fragment shader GLSL sobre un canvas WebGL. Si el navegador no soporta WebGL
se usa el fondo CSS y el juego funciona igual.

MINIJUEGOS
----------
- Campo de golf de Happy  (GolfMinigame):  frena la barra en la zona verde.
- Universidad de Billy    (QuizMinigame):  examen de cálculos rápidos.
- Estadio del Aguador     (RunMinigame):   esquiva ladrillos, toma balones.
- Mundo de Nicky          (WhackMinigame): toca 😈 y evita 😇.
- Escenarios nuevos del admin usan ClickMinigame u otro tipo a elección.

