# Клики с карточек «Я хочу…»

Правило: из карточки на главной любой конец сценария открывается не дальше четвёртого клика. Заглушка не обрывает путь: на ней есть ссылки следующего шага.

Счётчик ниже — клики уже после главной. Сама главная — ноль.

## 01 Играть → `/play`

| Клик | Куда |
| --- | --- |
| 1 | `/play`, либо сразу `/tournaments` кнопкой «Записаться на турнир» |
| 2 | `/tournaments`, `/rating`, `/me` |
| 3 | `/t/:slug`, `/players/:id`, `/me/entries` |
| 4 | `/t/:slug/enter`, `/t/:slug/live`, `/t/:slug/checkin` |

С главной до live короче: турниры (1) → «Смотреть Live» (2).

## 02 Тренироваться → `/train`

| Клик | Куда |
| --- | --- |
| 1 | `/train` |
| 2 | `/train/coaches`, `/train/groups`, `/clubs` |
| 3 | `/club/:clubSlug` |

## 03 Бронировать → `/booking`

| Клик | Куда |
| --- | --- |
| 1 | `/booking` |
| 2 | `/club/nomad-tta/booking` |
| 3 | `/booking/done` |

## 04 Проводить → `/organize`

| Клик | Куда |
| --- | --- |
| 1 | `/organize` |
| 2 | `/manage/tournaments/new`, `/leagues`, `/manage/tournaments/1` |
| 3 | `/leagues/nomad-2026`, `/manage/tournaments/1/conduct` |

Из календаря «К сезону» открывает лигу в один клик с `/tournaments`.

## 05 Тренировать → `/coach`

| Клик | Куда |
| --- | --- |
| 1 | `/coach` |
| 2 | `/manage/players`, `/coach/sessions` |

## 06 Управлять клубом → `/club-admin`

| Клик | Куда |
| --- | --- |
| 1 | `/club-admin` |
| 2 | `/manage`, `/clubs/new` |
| 3 | `/manage/today`, `/manage/bookings`, `/manage/settings` |

## Шапка и подвал

- «Войти» → `/login` (1), оттуда `/register` (2).
- «Вход для клубов» / «Клубам» → `/login/club` (1).
- «Или просто посмотреть рейтинг» → `/rating` (1).
- Индекс прототипа `/_screens` — служебный, не часть сценария гостя.
