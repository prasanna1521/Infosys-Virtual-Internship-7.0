import axios from "axios";
import lessons from "../data/lessons";

const API = "http://localhost:8080/api/lessons";

export async function importLessons() {
  try {

    for (const lesson of lessons) {

      const payload = {
        title: lesson.title,
        level: lesson.level,
        xp: lesson.xp,
        lessonData: JSON.stringify(lesson)
      };

      const res = await axios.post(API, payload);

      console.log(res.data);
    }

    alert("Imported Successfully");

  } catch (err) {

    console.error(err);

    if (err.response) {
      console.log(err.response.data);
      console.log(err.response.status);
    }

    alert("Import Failed");
  }
}