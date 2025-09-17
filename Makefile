DEFAULT_GOAL := up
DC := docker-compose

all: install build

restart: down up

install:
	${DC} run --rm vue-app npm install

build:
	${DC} build

up:
	${DC} up -d

down:
	${DC} down
