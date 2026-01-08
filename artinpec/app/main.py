from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.staticfiles import StaticFiles
from starlette.templating import Jinja2Templates
from jinja2 import ChoiceLoader, FileSystemLoader

app = FastAPI()

# Подключаем общую статику
app.mount("/static", StaticFiles(directory="static"), name="static")


# Подключаем шаблоны из обеих директорий
templates = Jinja2Templates(directory="templates")
templates.env.loader = ChoiceLoader([
    FileSystemLoader("templates"),
    FileSystemLoader("templates/visualizer"),  # 👈 добавили эту строку
])

# ===== Главная страница =====
@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    return templates.TemplateResponse("index.html", {"request": request})

# ===== Визуализатор =====
@app.get("/visualizer", response_class=HTMLResponse)
async def visualizer_redirect():
    return RedirectResponse(url="/visualizer/image")

@app.get("/visualizer/{page_name}", response_class=HTMLResponse)
async def visualizer_page(request: Request, page_name: str = "image"):
    template_name = f"visualizer/{page_name}.html"
    return templates.TemplateResponse(template_name, {"request": request})
