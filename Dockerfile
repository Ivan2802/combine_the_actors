FROM python:3.12-slim

WORKDIR /app


COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["fastapi", "dev", "api/main.py", "--host", "0.0.0.0"]

# docker build -t first_app .
# docker run --env-file .env -d -p 8000:8000 --dns 9.9.9.9 first_app

# docker logs -f <id>
# docker attach <id>
# docker exec -it <id> command