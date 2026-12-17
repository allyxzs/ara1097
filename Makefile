.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1097 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1097 demo

grafico:
	./bin/ara1097 grafico > assets/grafico.svg

serve:
	./bin/ara1097 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1097 grafico > /tmp/ara1097-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1097-grafico-check.svg
	./bin/ara1097 demo > /dev/null
	./bin/ara1097 map exemplo/hortas.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
