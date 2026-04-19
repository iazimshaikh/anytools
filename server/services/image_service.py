import img2pdf
import os

def convert_images_to_pdf(image_paths,output_pdf_path):
    with open(output_pdf_path,"wb") as f:
        f.write(img2pdf.convert(image_paths))
    return output_pdf_path