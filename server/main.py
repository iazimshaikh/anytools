from fastapi import FastAPI,UploadFile,File,BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import os
import uuid
import img2pdf


TEMP_DIR="temp_storage"
os.makedirs(TEMP_DIR,exist_ok=True)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



@app.post("/api/tools/image-to-pdf")
async def image_to_pdf(background_tasks: BackgroundTasks, files: list[UploadFile] = File(...)):
    job_id = str(uuid.uuid4())
    output_path = os.path.join(TEMP_DIR, f"{job_id}.pdf")
    input_paths = []

    try:
        for file in files:
            file_path = os.path.join(TEMP_DIR, f"{uuid.uuid4()}_{file.filename}")
            with open(file_path, "wb") as buffer:
                buffer.write(await file.read())
            input_paths.append(file_path)

        with open(output_path, "wb") as f:
            f.write(img2pdf.convert(input_paths))

        for path in input_paths:
            background_tasks.add_task(os.remove, path)
        background_tasks.add_task(os.remove, output_path)

        return FileResponse(output_path, media_type="application/pdf", filename="AnyTool_Converted.pdf")

    except Exception as e:
        return {"error": str(e)}