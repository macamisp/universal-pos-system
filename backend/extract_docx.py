import zipfile
import re
import os

try:
    docx_path = '../ProSystem.docx'
    if not os.path.exists(docx_path):
        print(f"Error: {docx_path} not found")
        exit(1)

    with zipfile.ZipFile(docx_path) as z:
        xml_content = z.read('word/document.xml').decode('utf-8')
        
    # Simple regex to remove xml tags
    text_content = re.sub('<[^>]+>', '', xml_content)
    
    with open('docx_content.txt', 'w', encoding='utf-8') as f:
        f.write(text_content)
        
    print("Extraction successful")
except Exception as e:
    with open('docx_error.txt', 'w') as f:
        f.write(str(e))
    print(f"Error: {e}")
