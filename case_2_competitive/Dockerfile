FROM python:3.11-slim

# System dependencies for Chrome + undetected-chromedriver
RUN apt-get update && apt-get install -y \
    wget curl gnupg unzip \
    libglib2.0-0 libnss3 libgconf-2-4 libfontconfig1 \
    libx11-6 libx11-xcb1 libxcb1 libxcomposite1 \
    libxcursor1 libxdamage1 libxext6 libxfixes3 \
    libxi6 libxrandr2 libxrender1 libxss1 libxtst6 \
    libappindicator1 libasound2 libatk1.0-0 libatk-bridge2.0-0 \
    libcups2 libdbus-1-3 libdrm2 libgbm1 libgtk-3-0 \
    xvfb \
    && rm -rf /var/lib/apt/lists/*

# Install Google Chrome
RUN wget -q https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb && \
    apt-get install -y ./google-chrome-stable_current_amd64.deb && \
    rm google-chrome-stable_current_amd64.deb

# Python dependencies
WORKDIR /app
COPY requirements_scraper.txt .
RUN pip install --no-cache-dir -r requirements_scraper.txt

# Copy scraper code
COPY . .

# Xvfb display for headless Chrome
ENV DISPLAY=:99

ENTRYPOINT ["python3", "pipeline.py"]
