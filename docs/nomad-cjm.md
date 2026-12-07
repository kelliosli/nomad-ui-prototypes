# Nomad — карта экранов прототипа

Главный вход — `/`, экран «Я хочу…». От карточки роли до любого конца не больше четырёх кликов. Готовые экраны: `/`, `/tournaments`, `/_screens`. Остальные маршруты открывают заглушку «Страница в работе» и сразу показывают следующий шаг.

Производство: `rating.nomadtta.kz` (рейтинг и турниры) и `nomadtta.kz` (академия). Этот репозиторий их не заменяет.

## Игрок — «Играть»

1. `/play` — хаб.
2. `/tournaments` — календарь. Кнопка «Записаться на турнир» на главной ведёт сюда сразу.
3. `/t/:tournamentSlug` — карточка.
4. `/t/:tournamentSlug/enter` — запись, один взнос.
5. `/t/:tournamentSlug/live` — табло.
6. `/t/:tournamentSlug/checkin` — «Я в зале».
7. `/rating` — таблица. Ссылка в подвале главной ведёт сюда сразу.
8. `/players/:playerId` — профиль.
9. `/me` — кабинет, `/me/entries` — заявки.

## Тренировка — «Тренироваться»

1. `/train`
2. `/train/coaches`, `/train/groups`, `/clubs`
3. `/club/:clubSlug`

## Бронь — «Бронировать»

1. `/booking`
2. `/club/:clubSlug/booking` — слоты (пример: `/club/nomad-tta/booking`)
3. `/booking/done`

## Организатор — «Проводить»

1. `/organize`
2. `/manage/tournaments/new`, `/leagues`, `/manage/tournaments/:tournamentId`
3. `/leagues/:leagueSlug` — с карточки лиги в календаре кнопка «К сезону» открывает `/leagues/nomad-2026`
4. `/manage/tournaments/:tournamentId/conduct`

## Тренер — «Тренировать»

1. `/coach`
2. `/manage/players`, `/coach/sessions`

## Клуб — «Управлять клубом»

1. `/club-admin`
2. `/manage`, `/clubs/new`
3. `/manage/today`, `/manage/bookings`, `/manage/settings`

## Аккаунт

- `/login` — «Войти»
- `/login/club` — «Вход для клубов» / «Клубам»
- `/register`

Шапка на внутренних экранах: Турниры, Рейтинг, Клубы. На главной шапка без этих ссылок, как на утверждённом макете: логотип, язык, вход для клубов, войти.
