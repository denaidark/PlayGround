<!-- omgithub:worker:start -->
## Process lifecycle

- Run long-lived servers and watchers in a persistent session such as tmux.
- Do not background them in bounded commands without explicit detachment and cleanup.
- After a timeout, inspect the process and endpoint before retrying or claiming failure.

## Shared machine

- Another build may run on this machine. Serve the app on port 3000, already set as PORT. Leave other ports alone.
- Keep temporary files in /tmp/omg8179889631232039.

## Linux browser and WebGPU capture

- Use the preinstalled `playwright-cli` executable from Actions or SSH.
- Use its headed Chromium, persistent Xvfb display, and SwiftShader configuration.
- Run `playwright-cli open http://localhost:3002` for the Pascal development server.
- Load a saved scene. Wait for actual geometry and the active WebGPU renderer.
- Run `playwright-cli screenshot --filename=screenshots/linux.png` after creating the output directory.
- Inspect the image. Reject loading screens, empty grids, and blank canvases.
- Report SwiftShader as CPU software rendering. Do not claim GPU hardware acceleration.
- Inspect `$HOME/.local/share/omgithub-playwright/linux.json` for launch settings.
- Use `playwright-cli --help` for commands and named sessions. Pass configuration only to `open`.

## Mobile browser games

- Support Android and iOS phones and tablets with responsive layouts and usable touch controls.
- Keep gameplay and controls visible within safe areas and avoid browser gesture conflicts.
- Add tilt controls only when appropriate; offer touch alternatives and request iOS motion permission from a user gesture when needed.
- Follow explicit device and control requirements in the user request.
<!-- omgithub:worker:end -->

<!-- omgithub:generation-docs:start -->
# Image, video and 3D generation API

Base URL: https://models.ondev.store

- **Text to image (MiniMax-H3-Image)** makes an image from a description, usually in 20 to 60 seconds.
- **Image edit (MiniMax-H3-Image)** changes an image, or combines two, usually in 30 to 60 seconds.
- **Image to 3D (TRELLIS.2)** turns one image into a textured 3D model (GLB), usually in 70 to 100 seconds.
- **Image to video (Wan 2.2)** makes a short video that starts from an image, usually in 30 to 90 seconds.
- **Video to animated 3D (ActionMeshV2)** animates a mesh from a short video, usually in 1 to 2 minutes.

They can be chained: make or edit an image, turn it into a model, render it from the front, turn that render into a video, then animate the model with the video.

All are asynchronous: create a job, poll it, then download the result. All jobs share one queue and run one at a time in the order received. When capacity is busy, a job is retried for a few minutes before it fails. A job stops at the latest 15 minutes after it starts processing. No API key is needed.

# Text to image (MiniMax-H3-Image)

## 1. Create a job

    POST /v1/text-to-image
    Content-Type: multipart/form-data

- `prompt` (required): what to draw, up to 2000 characters. Detailed descriptions work best.
- `aspect` (optional): `1:1` (default), `5:4`, `4:3`, `3:2`, `16:9`, `21:9`, `4:5`, `3:4`, `2:3` or `9:16`.
- `seed` (optional): integer from 0 to 2147483647. A random seed is chosen if omitted.

Example:

    curl -F prompt="An old wizard on a cliff at dusk, painted fantasy art" -F aspect=3:4 https://models.ondev.store/v1/text-to-image

Response `202 Accepted`:

    {"id": "0123456789abcdef0123456789abcdef", "status": "queued", "seed": 42, "aspect": "3:4", "created_at": "2027-01-01T00:00:00Z"}

## 2. Poll the job

    GET /v1/text-to-image/{id}

Works as for images to 3D below, with `image_url` in place of `model_url`. The error codes `capacity_unavailable` and `temporarily_unavailable` are explained there too. The extra error code `image_failed` means the image could not be generated from this request.

## 3. Download the image

    GET /v1/text-to-image/{id}/image.png

Returns a PNG of about 4 megapixels, for example 2048 x 2048 or 1760 x 2368. Returns `409` until the job has succeeded.

# Image edit (MiniMax-H3-Image)

## 1. Create a job

    POST /v1/image-edit
    Content-Type: multipart/form-data

- `image` (required): PNG, JPEG or WebP to change.
- `image_2` (optional): a second picture to combine with the first.
- `prompt` (required): the change to make, up to 2000 characters. Call the pictures `<Picture 1>` and `<Picture 2>`.
- `aspect` (optional): `auto` (default, the shape of the first picture) or any value listed for text to image.
- `seed` (optional): integer from 0 to 2147483647. A random seed is chosen if omitted.

The whole request can be up to 20 MB. The longer side of a picture can be at most 4 times the shorter side. Large pictures are scaled down to 1.8 megapixels, or 1 megapixel each when there are two. Transparent areas become white.

The whole image is redrawn, so small details can change. Say what must stay the same, including the background colour.

Use `--form-string` for the prompt with curl, because `-F` treats a leading `<` as a file name:

    curl -F image=@wizard.png --form-string prompt="<Picture 1> with a crimson robe. Keep the face, pose and plain white background." https://models.ondev.store/v1/image-edit

The response, polling and error codes are the same as for text to image, under `/v1/image-edit/{id}`.

## 2. Download the image

    GET /v1/image-edit/{id}/image.png

# Image to 3D (TRELLIS.2)

## 1. Create a job

    POST /v1/trellis2
    Content-Type: multipart/form-data

- `image` (required): PNG, JPEG or WebP, request size up to 10 MB. A single object on a plain or transparent background works best.
- `seed` (optional): integer from 0 to 2147483647. A random seed is chosen if omitted.

Example:

    curl -F image=@object.png -F seed=42 https://models.ondev.store/v1/trellis2

Response `202 Accepted`:

    {"id": "0123456789abcdef0123456789abcdef", "status": "queued", "seed": 42, "created_at": "2027-01-01T00:00:00Z"}

## 2. Poll the job

    GET /v1/trellis2/{id}

`status` is one of `queued`, `processing`, `succeeded` or `failed`. Poll every 5 to 10 seconds.

A succeeded job includes `model_url`. A failed job includes `error` with a `code` and a `message`:

- `capacity_unavailable`: generation is busy right now, try again in a few minutes. The request itself was fine.
- `temporarily_unavailable`: temporary problem, try again
- `generation_failed`: the image could not be turned into a model

## 3. Download the model

    GET /v1/trellis2/{id}/model.glb

Returns a binary glTF 2.0 file with WebP textures (`EXT_texture_webp`). Returns `409` until the job has succeeded.

# Image to video (Wan 2.2)

## 1. Create a job

    POST /v1/image-to-video
    Content-Type: multipart/form-data

- `image` (required): PNG, JPEG or WebP, used as the first frame.
- `prompt` (required): what should happen, up to 2000 characters.
- `last_image` (optional): PNG, JPEG or WebP to end on.
- `duration` (optional): 1 to 5 seconds, default 3.5.
- `seed` (optional): integer from 0 to 2147483647. A random seed is chosen if omitted.

The whole request can be up to 20 MB. To drive a 3D animation, use a plain background and ask for a static camera, the full body in frame and one clear gesture.

Example:

    curl -F image=@character.png -F prompt="The wizard raises his staff. Static camera." -F duration=3.1 https://models.ondev.store/v1/image-to-video

Response `202 Accepted`:

    {"id": "0123456789abcdef0123456789abcdef", "status": "queued", "seed": 42, "duration": 3.1, "created_at": "2027-01-01T00:00:00Z"}

## 2. Poll the job

    GET /v1/image-to-video/{id}

Works as for images to 3D, with `video_url` in place of `model_url`. The extra error code `video_failed` means the video could not be generated from this request.

## 3. Download the video

    GET /v1/image-to-video/{id}/video.mp4

Returns an H.264 MP4 at 16 frames per second without sound. Square images give 640 x 640, others at most 832 pixels on the longest side. Returns `409` until the job has succeeded.

# Video to animated 3D (ActionMeshV2)

## 1. Create a job

    POST /v1/actionmesh2
    Content-Type: multipart/form-data

- `video` (required): MP4 (H.264 recommended), MOV or WebM. Use one subject on a plain, flat background with a fixed camera. The background is removed automatically.
- `mesh` (optional): the GLB to animate. Without it, an untextured mesh is generated from the first frame.
- `seed` (optional): integer from 0 to 2147483647. A random seed is chosen if omitted.
- `format` (optional): `skinned` (default, smaller file) or `morph` (exact vertex positions for every frame, much larger file).
- `frames` (optional): most frames to animate, 16 to 91, default 46. Shorter videos use the frames they have, and at least 16 are needed.
- `stride` (optional): use one video frame in every 1 to 4, default 1.

The whole request can be up to 60 MB.

The mesh must be Y-up and in the same pose as the subject in the first frame of the video, which should show it from the front. It needs exactly one mesh with one material, at most 300000 vertices, no transform on its node, no compression, and no existing animation or skin. Models from `/v1/trellis2` can be used directly.

Example:

    curl -F video=@motion.mp4 -F mesh=@model.glb -F seed=44 https://models.ondev.store/v1/actionmesh2

Response `202 Accepted`:

    {"id": "0123456789abcdef0123456789abcdef", "status": "queued", "seed": 44, "format": "skinned", "frames": 46, "stride": 1, "created_at": "2027-01-01T00:00:00Z"}

## 2. Poll the job

    GET /v1/actionmesh2/{id}

Works as for images to 3D. A failed job can also have these error codes:

- `animation_failed`: the files could not be turned into an animation
- `invalid_video`, `invalid_mesh`: the file could not be used
- `video_too_short`: fewer than 16 frames after applying the stride

## 3. Download the animated model

    GET /v1/actionmesh2/{id}/model.glb

Returns a binary glTF 2.0 file with one animation. It plays at the frame rate of the video divided by the stride. Returns `409` until the job has succeeded.

# Retention and errors

## Retention

Jobs and files are deleted 24 hours after the job finishes. After that the API returns `404`.

## Errors

Request errors return JSON such as `{"error": {"code": "invalid_image", "message": "..."}}` with status 400, 404, 409, 411, 413 or 415.
<!-- omgithub:generation-docs:end -->
