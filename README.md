# Kaiju Terminal for Omarchy

A dark theme for [Omarchy](https://omarchy.org/) from the red monster in the terminal [Kaiju](https://github.com/bjarneo/kaiju). The monster has 16 × 16 blocks, and its eyes are a prompt and a cursor.

The theme has four wallpapers. Each wallpaper has a silent intro that ends with one blink and settles into the desktop image.

![The four wallpapers of Kaiju Terminal: Colossus, Ink, Ridge and Monster](screenshots/gallery.webp)

## Install

Kaiju Terminal needs Omarchy 4.7 or later.

```sh
omarchy theme install https://github.com/bjarneo/omarchy-kaiju-terminal-theme.git
```

To apply this theme again, run `omarchy theme set "Kaiju Terminal"`.

To select the next wallpaper, run `omarchy theme bg next`.

To enable the intros, run `omarchy theme bg intro enable`. Hyprland animations must also be on.

## Preview

[![Kaiju Terminal with Neovim and Cliamp on the wallpaper Monster](preview.png)](preview.png)

## Wallpapers

| Wallpaper | Scene | Intro |
| --- | --- | --- |
| [Colossus](backgrounds/1-colossus.webp) | A tower block has the shape of the monster and stands above a city at night. | The windows switch on, and then the two eyes light the fog. [Play](backgrounds/intros/1-colossus.mp4) |
| [Ink](backgrounds/2-ink.webp) | Red ink in black water forms the monster. | Ink falls into the water and builds the body. Red light comes from behind. [Play](backgrounds/intros/2-ink.mp4) |
| [Ridge](backgrounds/3-ridge.webp) | The monster stands in the fog behind a mountain lake. | A dark mass appears in the fog, and the eyes send out two beams. [Play](backgrounds/intros/3-ridge.mp4) |
| [Monster](backgrounds/4-monster.webp) | This is the picture of the shader `monster` in Kaiju, with one word in each block. | Letters fall around a prompt and a cursor, and write the monster. [Play](backgrounds/intros/4-monster.mp4) |

Each WebP image measures 6144 × 3456 pixels. Each H.264 intro runs for 5.25 seconds at 3840 × 2160 and 24 frames per second.

## Desktop

[`theme.toml`](theme.toml) sets these parts of the desktop:

- Windows are square blocks with one hard line and no glow. The line of the active window is red, and the frame adds two horns.
- A change of workspace is immediate, without an animation.
- The lock screen shows the wallpaper without blur, with the time in block letters.
- The screensaver writes the monster with falling letters. The monster moves to a different place every 40 seconds.
- The start screen and the shutdown screen show the monster.

![The lock screen with the time in block letters on the left side](screenshots/lock.webp)

![The Omarchy menu on the wallpaper Monster](screenshots/menu.webp)

## Font

`KaijuBlock.ttf` is a 5 × 7 block font for this theme. It has digits, punctuation and capital letters. It draws lowercase letters as capitals.
