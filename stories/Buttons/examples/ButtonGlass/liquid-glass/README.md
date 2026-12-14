# Liquid Glass для эксперимента в Storybook

[Исходники bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass/tree/ce60ac1563d41a28db965233eeb793e6608b7774/src/components/liquid-glass)
распространяются по [лицензии MIT](./LICENSE). В npm-пакет Triplex эти файлы не входят.

- `engine.ts` и `dom-snapshot.ts` содержат WebGL2-рендерер и отрисовку фона. Применены форматирование и правка prefer-const.
- Из `glass-layer.tsx` взят GlassLayer без вспомогательных компонентов и глобальных стилей React 19. В версии для React 18 добавлен forwardRef, обновление ref перенесено в useLayoutEffect.
- Стили кнопки и canvas находятся в соседнем Playground.module.less. Область снимка ограничена фоном каждой кнопки.
