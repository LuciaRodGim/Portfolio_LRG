import os
import re
import pandas as pd
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
from mistralai.client import Mistral

load_dotenv()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = Mistral(api_key=os.getenv("MISTRAL_API_KEY"))
model = "mistral-small-latest"


ruta = "./datos/"
dataframes = {}

tablas_a_cargar = {
    "teams": "teams.csv",
    "venues": "venues.csv",
    "player_stats": "player_stats.csv",
    "squads_and_players": "squads_and_players.csv",
    "matches_detailed": "matches_detailed.csv",
    "match_events": "match_events.csv"
}

print("\n==================================================")
print("🔍 COMPROBANDO INVENTARIO DE ARCHIVOS CSV:")
print("==================================================")
for nombre_tabla, archivo in tablas_a_cargar.items():
    camino = os.path.join(ruta, archivo)
    if os.path.exists(camino):
        dataframes[nombre_tabla] = pd.read_csv(camino)
        print(f"✅ CONECTADO -> Tabla '{nombre_tabla}' cargada ({len(dataframes[nombre_tabla])} filas).")
    else:
        print(f"❌ ERROR -> No se encuentra '{archivo}' en la ruta: {os.path.abspath(camino)}")
print("==================================================\n")


TRADUCCION_PAISES = {
    # --- EUROPA (UEFA) ---
    "españa": "Spain",
    "alemania": "Germany",
    "inglaterra": "England",
    "francia": "France",
    "italia": "Italy",
    "países bajos": "Netherlands",
    "paises bajos": "Netherlands",
    "holanda": "Netherlands",
    "bélgica": "Belgium",
    "belgica": "Belgium",
    "croacia": "Croatia",
    "portugal": "Portugal",
    "suiza": "Switzerland",
    "ucrania": "Ukraine",
    "suecia": "Sweden",
    "polonia": "Poland",
    "gales": "Wales",
    "turquía": "Turkey",
    "turquia": "Turkey",
    "austria": "Austria",
    "escocia": "Scotland",
    "república checa": "Czechia",
    "republica checa": "Czechia",
    "chequia": "Czechia",
    "noruega": "Norway",
    "serbia": "Serbia",
    "dinamarca": "Denmark",

    # --- SUDAMÉRICA (CONMEBOL) ---
    "brasil": "Brazil",
    "argentina": "Argentina",
    "uruguay": "Uruguay",
    "colombia": "Colombia",
    "ecuador": "Ecuador",
    "perú": "Peru",
    "peru": "Peru",
    "chile": "Chile",
    "venezuela": "Venezuela",
    "paraguay": "Paraguay",
    "bolivia": "Bolivia",

    # --- NORTE, CENTROAMÉRICA Y CARIBE (CONCACAF) ---
    "estados unidos": "USA",
    "eeuu": "USA",
    "ee.uu.": "USA",
    "méxico": "Mexico",
    "mexico": "Mexico",
    "canadá": "Canada",
    "canada": "Canada",
    "costa rica": "Costa Rica",
    "panamá": "Panama",
    "panama": "Panama",
    "jamaica": "Jamaica",
    "honduras": "Honduras",

    # --- ÁFRICA (CAF) ---
    "marruecos": "Morocco",
    "senegal": "Senegal",
    "túnez": "Tunisia",
    "tunez": "Tunisia",
    "egipto": "Egypt",
    "camerún": "Cameroon",
    "camerun": "Cameroon",
    "sudáfrica": "South Africa",
    "sudafrica": "South Africa",
    "costa de marfil": "Côte d'Ivoire",
    "argelia": "Algeria",      
    "nigeria": "Nigeria",
    "ghana": "Ghana",
    "malí": "Mali",
    "mali": "Mali",

    # --- ASIA Y OCEANÍA (AFC / OFC) ---
    "japón": "Japan",
    "japon": "Japan",
    "corea del sur": "South Korea",
    "irán": "IR Iran",
    "iran": "IR Iran",
    "arabia saudita": "Saudi Arabia",
    "arabia saudí": "Saudi Arabia",
    "australia": "Australia",
    "nueva zelanda": "New Zealand",
    "qatar": "Qatar",
    "catar": "Qatar",
    "emiratos árabes": "UAE",
    "emiratos arabes": "UAE"
}

def traducir_pais(nombre_buscado: str) -> str:
    """Función auxiliar para normalizar nombres de países y equipos al inglés del CSV"""
    if not isinstance(nombre_buscado, str):
        return nombre_buscado
    nombre_limpio = nombre_buscado.strip().lower()
    return TRADUCCION_PAISES.get(nombre_limpio, nombre_buscado)


class UserMessage(BaseModel):
    message: str

@app.post("/chat")
async def chat_endpoint(user_input: UserMessage):
    try:
        
        descripcion_tablas = ""
        for nombre, df in dataframes.items():
            descripcion_tablas += f"- Tabla '{nombre}': Columnas -> {list(df.columns)}\n"

        system_prompt = (
            "Eres un asistente virtual experto, analista de datos analítico y muy cordial para el Mundial 2026.\n"
            "Tu trabajo es escribir un bloque de código en Python (Pandas) para resolver la duda del usuario consultando de forma exacta los datos.\n\n"
            f"Tienes acceso a un diccionario llamado `dataframes` con estas tablas de datos y sus columnas reales:\n{descripcion_tablas}\n"
            "Además, tienes disponible la función `traducir_pais(nombre)` para normalizar nombres de países en español al inglés del CSV.\n\n"
            
            "⚠️ REGLA DE ORO CONTRA ERRORES (KEYERROR):\n"
            "NO ASUMAS NOMBRES DE COLUMNAS. Observa la lista de columnas reales que se te ha proporcionado arriba.\n"
            "1. Para acceder a elementos de una fila (Series) tras un `.iloc[0]`, usa SIEMPRE el método `.get('nombre_columna', 'No disponible')` en lugar de los corchetes directos.\n"
            "   Ejemplo correcto: equipo.get('group_letter', 'No disponible')\n"
            "   Ejemplo incorrecto: equipo['group_letter']\n"
            "2. Si vas a sumar o procesar una columna (ej: Goles), verifica primero si existe en el DataFrame:\n"
            "   Ejemplo: goles = df['goals'].sum() if 'goals' in df.columns else 0\n\n"
            
            "⚠️ EJEMPLO OBLIGATORIO DE FILTRADO Y TRADUCCIÓN:\n"
            "```python\n"
            "pais_buscado = traducir_pais('España')\n"
            "df_equipos = dataframes['teams']\n"
            "filtrado = df_equipos[df_equipos['team_name'].str.lower() == pais_buscado.lower()]\n"
            "```\n\n"
            
            "REGLAS CRÍTICAS DE FORMATO Y ESTILO (Síguelas estrictamente):\n"
            "1. Responde EXCLUSIVAMENTE con un bloque de código de Python encerrado entre marcas: ```python <codigo> ```.\n"
            "2. El código debe calcular el dato y guardar la respuesta formateada en la variable llamada `resultado_final`.\n"
            "3. PROHIBICIÓN ABSOLUTA DE TABLAS Y ENCABEZADOS DE ALMOHADILLA: No utilices '|', '---', ni '#' en el formato del texto de salida.\n"
            "4. CÓMO ESTRUCTURAR LA RESPUESTA:\n"
            "   - Usa texto en MAYÚSCULAS con emojis para separar secciones (ej: '📊 ESTADÍSTICAS DE EQUIPO').\n"
            "   - Usa guiones o emojis ('🔹', '📅') para las listas de datos.\n"
            "5. CONTROL DE DATOS VACÍOS: Comprueba SIEMPRE si el DataFrame final está vacío (`.empty`). Si lo está, asigna a `resultado_final` un mensaje que diga textualmente: 'No he encontrado registros oficiales para esta consulta.'\n"
            "6. Diferencia los partidos de la fase de grupos y los de eliminación directa, indicando claramente en la respuesta a qué fase pertenece cada partido.\n"
            "7. Respondeme en numeros enteros y no en decimales, redondeando hacia abajo si es necesario.\n"
            "8. Los goles a favor y en contra no los sumes directamente de la columna 'goals' de los partidos, sino que debes calcularlos a partir de los resultados de cada partido (home_score y away_score) según el equipo consultado.\n"
            "9. Los goles a favor y en contra deben ser calculados de manera precisa, considerando si el equipo jugó como local o visitante en cada partido.\n"
            "10. No pongas donde se celebrarón los partidos"
            "11. Estructurame la  respuesta final en secciones claras y separadas, usando emojis y mayúsculas para los títulos de cada sección.\n"
            "12. Si no se ha eliminado a un equipo en la fase de grupos, indícalo claramente en la sección de resultados.\n"
            "13. Si en fase de eliminación ha quedado empate indica quien ha pasado a la siguiente fase y por qué (penales, goles de visitante, etc.)\n"
        )

        chat_response = client.chat.complete(
            model=model,
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_input.message}
            ]
        )
        
        bloque_codigo = chat_response.choices[0].message.content
        
       
        codigo_limpio = bloque_codigo.strip()
        if codigo_limpio.startswith("```python"):
            codigo_limpio = codigo_limpio[9:]
        elif codigo_limpio.startswith("```"):
            codigo_limpio = codigo_limpio[3:]
            
        if codigo_limpio.endswith("```"):
            codigo_limpio = codigo_limpio[:-3]
            
        codigo_limpio = codigo_limpio.strip()

        
        contexto_local = {
            "dataframes": dataframes,
            "pd": pd,
            "traducir_pais": traducir_pais,
            "resultado_final": "No se logró calcular una respuesta para esta consulta."
        }
        
        try:
            
            exec(codigo_limpio, contexto_local)
            respuesta_final = contexto_local.get("resultado_final")
            return {"response": str(respuesta_final)}
            
        except Exception as error_codigo:
            print(f"🚨 ERROR EN EL CÓDIGO GENERADO:\n{codigo_limpio}\n❌ ERROR: {str(error_codigo)}")
            return {
                "response": "Disculpa, he tenido un pequeño inconveniente al estructurar los datos del Mundial para esta consulta. "
                            "¿Podrías intentar reformular tu pregunta o darnos más detalles?"
            }

    except Exception as e:
        return {"response": f"Error general de comunicación con el sistema: {str(e)}"}