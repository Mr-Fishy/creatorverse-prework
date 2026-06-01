# WEB103 Prework - Creatorverse

Submitted by: **Evan Fish**

About this web app: **Creatorverse is a full-stack, responsive web application designed to catalog and showcase digital content creators. It features a dynamic grid interface where users can easily view, add, edit, and delete creator profiles—complete with channel links, descriptions, and creator images. The app leverages modern React component architecture, framework-level routing, and a Supabase backend to deliver a fast and intuitive user experience.**

Time spent: **6 hours**

## Required Features

The following **required** functionality is completed:

- [x] **A logical component structure in React is used to create the frontend of the app**
- [x] **At least five content creators are displayed on the homepage of the app**
- [x] **Each content creator item includes their name, a link to their channel/page, and a short description of their content**
- [x] **API calls use the async/await design pattern via Axios or fetch()**
- [x] **Clicking on a content creator item takes the user to their details page, which includes their name, url, and description**
- [x] **Each content creator has their own unique URL**
- [x] **The user can edit a content creator to change their name, url, or description**
- [x] **The user can delete a content creator**
- [x] **The user can add a new content creator by entering a name, url, or description and then it is displayed on the homepage**

The following **optional** features are implemented:

- [ ] Picocss is used to style HTML elements
- [x] The content creator items are displayed in a creative format, like cards instead of a list
- [x] An image of each content creator is shown on their content creator card

The following **additional** features are implemented:

- [x] Utilizing React-Router's [Framework](https://reactrouter.com/start/framework/routing) Method
- [x] Tailwindcss v4 styling

## Video Walkthrough

Here's a walkthrough of implemented required features:

👉🏿<img src='http://i.imgur.com/link/to/your/gif/file.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace this with whatever GIF tool you used! -->
GIF created with ...  👉🏿 GIF tool here
<!-- Recommended tools:
[Kap](https://getkap.co/) for macOS
[ScreenToGif](https://www.screentogif.com/) for Windows
[peek](https://github.com/phw/peek) for Linux. -->

## Notes

One of the primary challenges (or at least concerns) that I had during develpment was the Supabase typing system. Ensuring that the accessed data was correctly typed to the database in terms of variable names and organization were valid with Supabase. With this project being my first time using Supabase, I had to do some initial research to understand the client and API.

I also focused on utilizing asynchronous state management (specifically in the Add / Edit forms). With the asynchronous state, I had to ensure that interface components were not de-synced from the state for the user interactions. For example, making sure that the "Save" button was disabled if the form input was invalid.

## License

Copyright 2026 Evan Fish

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> <http://www.apache.org/licenses/LICENSE-2.0>

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
