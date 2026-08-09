import psycopg2
from lessons_data import lessons
import json


connection = psycopg2.connect(

    host="localhost",
    database="neolearn",
    user="postgres",
    password="prasanna15",
    port="5432"

)


cursor = connection.cursor()
cursor.execute("SELECT current_database();")
print("Database:", cursor.fetchone())

cursor.execute("SELECT current_schema();")
print("Schema:", cursor.fetchone())

cursor.execute("SELECT tablename FROM pg_tables WHERE schemaname='public';")
print("Tables:", cursor.fetchall())

for lesson in lessons:

    cursor.execute(
    """
    INSERT INTO lessons
    (
    title,
    level,
    objectives,
    learn,
    reading,
    practice,
    speaking,
    interview_questions,
    jam,
    writing,
    coding,
    video,
    quiz,
    xp
    )

    VALUES
    (
    %s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s,%s
    )
    """,

    (

    lesson["title"],
    lesson["level"],

    json.dumps(lesson["objectives"]),
    lesson["learn"],
    lesson["reading"],
    lesson["practice"],
    lesson["speaking"],

    json.dumps(lesson["interview"]),

    lesson["jam"],
    lesson["writing"],
    lesson["coding"],
    lesson["video"],

    json.dumps(lesson["quiz"]),

    lesson["xp"]

    )
    )


connection.commit()


cursor.close()
connection.close()


print("Lessons Imported Successfully")