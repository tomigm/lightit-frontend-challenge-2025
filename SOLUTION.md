

# Tools selection

I decided to Use NextJS because the task gave me the posibility to use any tool within React ecosystem. I think that Next is a great option for a CRUD app like this one.
Next's shines when fetching and rendering dynamic data, and provides a set of tools that are great helpers while developing.
I added some extra dependencies along with Typescript, these are:

- "clsx", "tailwind-merge": For helper funcions, to merge styles 
- "dayjs": Form atting purposes, tiny library with useful features
- "next-themes": This library provides a straightaway method to apply darkmode in any app
- "react-icons": Set of icons with multiple variants/sources, I opted for feather icons
- "tw-animate-css": Not used, but installed for extra Personalization
- "use-debounce": Used for debouncing input values,
- "Zod": Used for type safety in forms

# Architecture / design

The app consist in a main route and 2 extra routes to edit and create items in the DB.
The provided API gives the possibility to CRUD (as indicated here https://github.com/mockapi-io/docs/wiki/Code-examples#crud), so I organized all my CRUD methods in a separate file (`/lib/data` for fetchers mostly, `/lib/actions` for form/server actions/mutating data).
All content is served from the Server, as well as the filters and pagination, I wanted to avoid storing the values in the Client.
Each part of the app is componetized, some components can be further atomized, but for MVP purposes, we have some components doing several actions at once.

# Design

I followed https://lightit.io/ design, first extracting the pallette and then matching the site aesthetics with the app, I used 100% Tailwind for this, without the use of external UI/component libraries.
Dark/light mode iss also implemented using `Next-themes` as the provider, responsive breakpoint were also added.

# Technical decision / Tech debt

- Edituser / Createuser forms: Here i tried adding a fileuploader and parsing the Blob to Base64. Due to API Limitations, i was unable to upload a Base64 string to the API, so finally I used a plain URL for the avatar (code is commented in `lib/actions`).
- Form checks: I used Zod for server-side validation an plain HTML rules for front-end validation.
- Routing vs modals: I decided to use routes instead of modals, because this way users are able to visit specific urls to perform specific actions (ie: for creating a new  patient, users can go to `create-user`) 
- Alerts/messages: I used plain HTML alerts for MVP purposes, in a real-world scenario, these can be handled with other more appealing elements, such as toasts or subtle alerts in the UI
- Sorting/filtering: All these operations are done using queryparameterys in the URL, this way we can take advantage of Next's SSR capabilities


