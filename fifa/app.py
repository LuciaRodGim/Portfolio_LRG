import os
import pandas as pd
import chainlit as cl
from dotenv import load_dotenv
from mistralai.client import Mistral

load_dotenv()

api_key = os.getenv("MISTRAL_API_KEY")
model = "mistral-small-latest"
client = Mistral(api_key=api_key)

def generar_contexto_desde_csv():
    """
    Lee de forma inteligente los 12 archivos CSV del Mundial 2026.
    Carga completos los maestros y partidos, e inyecta muestras estructurales 
    de las tablas masivas para que la IA conozca todo el modelo relacional.
    """
    ruta_carpeta = "./datos/"
    
    contexto_base = (
        "Eres un asistente experto en el dataset oficial del Mundial de la FIFA 2026 y modelado de datos (Power BI y SQL).\n"
        "A continuación se te proporciona la base de datos extraída directamente de los archivos CSV. "
        "Utiliza esta información para guiar al usuario, responder preguntas sobre los equipos, partidos, sedes "
        "o explicarle cómo estructurar y relacionar las tablas en sus tableros o consultas.\n\n"
    )
    
   
    ruta_teams = os.path.join(ruta_carpeta, "teams.csv")
    if os.path.exists(ruta_teams):
        df_teams = pd.read_csv(ruta_teams)
        contexto_base += "### TABLA MAESTRA: TEAMS (Todos los equipos del torneo)\n"
        contexto_base += df_teams.to_markdown(index=False) + "\n\n"
    
   
    ruta_venues = os.path.join(ruta_carpeta, "venues.csv")
    if os.path.exists(ruta_venues):
        df_venues = pd.read_csv(ruta_venues)
        contexto_base += "### TABLA MAESTRA: VENUES (Todas las sedes y estadios)\n"
        contexto_base += df_venues.to_markdown(index=False) + "\n\n"
        
    
    ruta_stages = os.path.join(ruta_carpeta, "tournament_stages.csv")
    if os.path.exists(ruta_stages):
        df_stages = pd.read_csv(ruta_stages)
        contexto_base += "### TABLA MAESTRA: TOURNAMENT_STAGES (Estructura de fases)\n"
        contexto_base += df_stages.to_markdown(index=False) + "\n\n"
        
   
    ruta_referees = os.path.join(ruta_carpeta, "referees.csv")
    if os.path.exists(ruta_referees):
        df_referees = pd.read_csv(ruta_referees)
        contexto_base += "### TABLA MAESTRA: REFEREES (Cuerpo arbitral)\n"
        contexto_base += df_referees.to_markdown(index=False) + "\n\n"

    
    ruta_detailed = os.path.join(ruta_carpeta, "matches_detailed.csv")
    if os.path.exists(ruta_detailed):
        df_detailed = pd.read_csv(ruta_detailed)
        contexto_base += "### TABLA: MATCHES_DETAILED (Historial completo de resultados, estadios y elecciones de jugador del partido)\n"
        contexto_base += df_detailed.to_markdown(index=False) + "\n\n"



    contexto_base += "--- ENTORNO DE DESARROLLO / DETALLES DE COLUMNAS DE TABLAS MASIVAS ---\n\n"

    ruta_matches = os.path.join(ruta_carpeta, "matches.csv")
    if os.path.exists(ruta_matches):
        df_matches = pd.read_csv(ruta_matches)
        contexto_base += f"### TABLA: MATCHES (ID Relacionales de partidos - Total filas: {len(df_matches)})\n"
        contexto_base += "Muestra de ejemplo para ver las columnas y formato:\n"
        contexto_base += df_matches.head(5).to_markdown(index=False) + "\n\n"


    ruta_squads = os.path.join(ruta_carpeta, "squads_and_players.csv")
    if os.path.exists(ruta_squads):
        df_squads = pd.read_csv(ruta_squads)
        contexto_base += f"### TABLA: SQUADS_AND_PLAYERS (Lista global de futbolistas convocados - Total filas: {len(df_squads)})\n"
        contexto_base += "Muestra de ejemplo para ver las columnas y formato:\n"
        contexto_base += df_squads.head(5).to_markdown(index=False) + "\n\n"


    ruta_pstats = os.path.join(ruta_carpeta, "player_stats.csv")
    if os.path.exists(ruta_pstats):
        df_pstats = pd.read_csv(ruta_pstats)
        contexto_base += f"### TABLA: PLAYER_STATS (Métricas de goles, asistencias y minutos jugados - Total filas: {len(df_pstats)})\n"
        contexto_base += "Muestra de ejemplo para ver las columnas y formato:\n"
        contexto_base += df_pstats.head(5).to_markdown(index=False) + "\n\n"


    ruta_events = os.path.join(ruta_carpeta, "match_events.csv")
    if os.path.exists(ruta_events):
        df_events = pd.read_csv(ruta_events)
        contexto_base += f"### TABLA: MATCH_EVENTS (Goles, tarjetas y revisiones VAR minuto a minuto - Total filas: {len(df_events)})\n"
        contexto_base += "Muestra de ejemplo para ver las columnas y formato:\n"
        contexto_base += df_events.head(5).to_markdown(index=False) + "\n\n"

    ruta_lineups = os.path.join(ruta_carpeta, "match_lineups.csv")
    if os.path.exists(ruta_lineups):
        df_lineups = pd.read_csv(ruta_lineups)
        contexto_base += f"### TABLA: MATCH_LINEUPS (Titulares, suplentes y posiciones tácticas - Total filas: {len(df_lineups)})\n"
        contexto_base += "Muestra de ejemplo para ver las columnas y formato:\n"
        contexto_base += df_lineups.head(5).to_markdown(index=False) + "\n\n"


    ruta_tstats = os.path.join(ruta_carpeta, "match_team_stats.csv")
    if os.path.exists(ruta_tstats):
        df_tstats = pd.read_csv(ruta_tstats)
        contexto_base += f"### TABLA: MATCH_TEAM_STATS (Posesión, remates y faltas de cada selección por juego - Total filas: {len(df_tstats)})\n"
        contexto_base += "Muestra de ejemplo para ver las columnas y formato:\n"
        contexto_base += df_tstats.head(5).to_markdown(index=False) + "\n\n"


    ruta_pred = os.path.join(ruta_carpeta, "match_prediction_features.csv")
    if os.path.exists(ruta_pred):
        df_pred = pd.read_csv(ruta_pred)
        contexto_base += f"### TABLA: MATCH_PREDICTION_FEATURES (Dataset plano e independiente para Machine Learning/Modelos xG - Total filas: {len(df_pred)})\n"
        contexto_base += "Muestra de ejemplo para ver las columnas y formato:\n"
        contexto_base += df_pred.head(5).to_markdown(index=False) + "\n\n"


    contexto_base += (
        "\nRecuerda: Si el usuario te pregunta por listados completos de jugadores individuales, "
        "eventos específicos de minutos precisos o alineaciones exactas de un partido, aclárale de forma educada "
        "que, para proteger el rendimiento de la aplicación web, solo posees una muestra estructural de esas tablas "
        "y enséñale cuáles son las columnas involucradas para que él pueda hacer la consulta en su SQL o Power BI."
    )
    
    return contexto_base

@cl.on_chat_start
async def start():

    await cl.Message(content="📊 Cargando base de datos de los CSV...").send()
    
    DATASET_CONTEXT = generar_contexto_desde_csv()
    

    cl.user_session.set(
        "chat_history", 
        [{"role": "system", "content": DATASET_CONTEXT}]
    )
    
    await cl.Message(
        content="⚽ **¡Base de datos cargada con éxito!** ⚽\n\n"
                "Ya conozco los equipos y estadios reales del mundial gracias a tus CSVs. "
                "¿Qué deseas consultar?"
    ).send()

@cl.on_message
async def main(message: cl.Message):
    chat_history = cl.user_session.get("chat_history")
    chat_history.append({"role": "user", "content": message.content})
    
    msg = cl.Message(content="")
    await msg.send()
    
    try:
        chat_response = client.chat.complete(
            model=model,
            messages=chat_history
        )
        
        response_text = chat_response.choices[0].message.content
        chat_history.append({"role": "assistant", "content": response_text})
        cl.user_session.set("chat_history", chat_history)
        
        msg.content = response_text
        await msg.update()
        
    except Exception as e:
        msg.content = f"⚠️ Error: {str(e)}"
        await msg.update()