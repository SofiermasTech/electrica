include .env
export

DEFAULT_GOAL := up
DC := docker-compose

env:
	@[ ! -f .env ] && cp .env.example .env || echo ".env already exists"

all: env install build up

restart: down up

install:
	${DC} run --rm vue npm install

build: env
	@${DC} build

up:
	@${DC} up -d

down:
	@${DC} down

in:
	@$(DC) exec api vue-app