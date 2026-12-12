# Fruit Blade · Перевал 217

[**Играть на русском**](https://art-vish.github.io/route-217-fruit-blade/?lang=ru) · [**Play in English**](https://art-vish.github.io/route-217-fruit-blade/?lang=en) · [**Скачать для игры без интернета**](https://github.com/art-vish/route-217-fruit-blade/releases/download/v1.0.0/Route-217-Fruit-Blade.html)

[![Взмах меча под воротами тории на дождливом перевале](preview.jpg)](https://art-vish.github.io/route-217-fruit-blade/)

Run through the rain on a mountain pass in Japan. Slice fruit as it leaps out of the bushes and around bends. Hold **Shift** to sprint, click or press **E** to swing, and press **Q** to slow time. On a touchscreen, push the left stick to the edge and tap the sword.

Самостоятельная версия игры от первого лица. На дождливом перевале в Гумме из зарослей и из-за поворотов вылетают арбузы, яблоки, мандарины, киви и питахайи. С каждым пройденным участком они появляются чаще и собираются в группы до пяти штук.

## Как играть

Откройте [игру в браузере](https://art-vish.github.io/route-217-fruit-blade/?lang=ru) с WebGL 2 и аппаратным ускорением. Для игры без интернета скачайте **Route-217-Fruit-Blade.html** по ссылке выше и откройте файл в браузере. «Начать забег» включает фрукты и счёт. «Прогулка» позволяет пройти тот же перевал без атак. Английский и русский языки переключаются вверху экрана.

| Действие | На компьютере |
| --- | --- |
| Ходьба и бег | WASD и Shift |
| Обзор | Мышь или стрелки. Если курсор виден, зажмите левую кнопку и потяните |
| Взмах мечом | Левая кнопка мыши или E. Удерживайте для серии |
| Замедление | Удерживайте правую кнопку мыши или переключайте клавишей Q |
| Прыжок / приседание | Пробел / C |
| Фонарь / звук / интерфейс | F / M / H |
| Пауза | Esc или P |

На сенсорном экране двигайте левый стик до края для бега. Проведите пальцем по сцене для обзора. Меч отвечает за взмах, песочные часы включают и выключают замедление.

Когда центральная метка загорится, сделайте одиночный взмах. Точное попадание даёт втрое больше очков. Соседние попадания складываются в серию. Множитель растёт до ×10. Встреча с пропущенным фруктом сбрасывает серию и отнимает одно из пяти делений здоровья. От фрукта можно уклониться. Финиша нет, после потери здоровья можно начать новый забег.

Настройки доступны в главном меню и на паузе. Вертикальный угол обзора регулируется от 50° до 105°, по умолчанию 74°. Бег немного расширяет поле зрения при включённом покачивании. Замедление сужает угол на 10°. Автоповорот ведёт камеру вдоль изгиба дороги, его можно отключить. Бег ускорен с 5,64 до 6,768 м/с, ходьба осталась на 2,88 м/с. Настройки и лучшие результаты сохраняются локально, когда браузер поддерживает хранилище для открытого файла.

## Разработка

Используйте Node.js и npm в этой папке.

```sh
npm ci
npm test
npm start
```

Откройте [локальную игру](http://127.0.0.1:4217/). Переменная PORT меняет порт. Сервер разработки собирает JavaScript при обновлении страницы.

- `npm run build` обновляет статическую версию в `docs/`. GitHub Pages публикует эту папку из ветки `main`. После правок соберите игру и включите обновлённые файлы из `docs/` в коммит.
- `npm run pack` собирает автономный HTML с графикой и звуком.
- `npm test` проверяет спринт, столкновения с краями дороги, повороты, угол обзора и непрерывность пути на дистанции свыше пяти километров.

## Устройство игры

- `course.js` задаёт траекторию и переносит шесть участков по 24 метра вдоль неё. Набор декораций используется повторно, с разной кривизной и сменой цвета листвы. Через 4,8 км последовательность поворотов повторяется со смещением. Пройденное расстояние и сложность не сбрасываются.
- `world.js`, `terrain.js` и `sign.js` создают окружение, включая дорогу, тории, пагоду и фонари.
- `motor.js` и `input.js` управляют движением и камерой. `main.js`, `menu.js`, `locale.js` и `index.html` отвечают за состояние игры, интерфейс и языки.
- `field.js` создаёт меч и анимирует взмахи. `fruits.js` строит целые плоды и срезы. `combat.js` рассчитывает волны, прыжки, попадания и разлёт капель.
- `renderer.js`, `shaders.js`, `shadows.js` и `weather.js` отвечают за графику и погоду. `audio.js` сочетает стереопетлю дождя с синтезированными звуками. Для пересоздания дождя нужны Python, пакеты из requirements.txt и FFmpeg. Запустите `python3 rain.py`.

## Credits

Created by Artem Vishnya with Codex. The panorama and foliage textures were generated with ImageGen. Their prompts are in [images.json](images.json).

Surface textures from [Poly Haven](https://polyhaven.com/license) are CC0. The scene uses [Worn Asphalt](https://polyhaven.com/a/worn_asphalt), [Mossy Stone Wall](https://polyhaven.com/a/mossy_stone_wall), [Mossy Rock](https://polyhaven.com/a/mossy_rock), [Japanese Cedar Bark](https://polyhaven.com/a/japanese_cedar_bark) and [Leaves Forest Ground](https://polyhaven.com/a/leaves_forest_ground).

[Three.js](https://threejs.org/) r180 is distributed under the [MIT license](THREE-LICENSE.txt). The license is included in both builds.
