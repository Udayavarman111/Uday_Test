FROM mcr.microsoft.com/playwright:focal

WORKDIR /usr/src/app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

ENV PWD=/usr/src/app

CMD ["npm", "test"]
