import { importLessons } from "../services/importLessons";

function ImportLessons() {

    return (
        <div style={{padding:"40px"}}>

            <h2>Import Lessons</h2>

            <button onClick={importLessons}>
                Import 50+ Lessons
            </button>

        </div>
    );

}

export default ImportLessons;