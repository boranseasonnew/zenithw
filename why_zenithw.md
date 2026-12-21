# Why Does ZenithW Exist?

*About 5 minutes · [Back to the README](README.md)*

*If [cobalt](https://cobalt.tools/) already exists, why did I build another downloader?*

Fair question. I liked cobalt because I could paste a link, get my file and get on with my day. That’s still what I want from a downloader most of the time.

The trouble is, I’m also the guy who wants to pick the audio track, keep the subtitles, change the filename and find out why a perfectly good video won’t open in my editor. Then, the very next morning, I want all those damn options out of my way so I can save one song.

So yeah, I’m responsible for both sides of the design problem. :D

That’s how ZenithW started. I wanted to see how much control I could give myself while keeping that first paste-and-download experience I liked so much.

## Why is my download at 90% if the video is done?

There’s a [little test in the desktop app](desktop/native/src/progress.rs) that probably explains my approach to ZenithW better than a whole page of feature lists.

The test gives the downloader a ridiculously tiny video. The video stream is 900 bytes and the audio stream is 100 bytes. The video finishes. What should the progress bar say?

**90%.** We’ve got the picture. We’re still waiting for the sound.

That sounds obvious until you look at what the app actually receives. A site can serve video and audio separately. When [yt-dlp](https://github.com/yt-dlp/yt-dlp) reports that the first stream is finished, it’s telling the truth. If ZenithW takes that as a cue to show you 100%, you get to watch your download finish, start again and somehow finish a second time.

The Rust code keeps track of each stream and adds up the bytes when it knows the sizes. Once both streams arrive, the app switches to a processing stage. [FFmpeg](https://ffmpeg.org/) can then put the picture and sound together in one file.

My favorite bit of that test is the check right after the audio finishes. It makes sure the percentage disappears during processing. At that point we know how many bytes arrived, but that tells us very little about how long the merge will take.

I’d much rather see “Merging video and audio” than spend a minute staring at 100% wondering if the damn thing froze.

## Sometimes you can skip the expensive part

Say you’ve got an MKV file and your editor wants an MP4. You could spend ten minutes fiddling with bitrate settings. Before you do that, check what’s inside the file.

MKV and MP4 are containers. The video inside might already be encoded with H.264 and the audio with AAC. If your editor accepts those tracks in an MP4, [Remux](https://zenithw.space/en/remux) can copy them across. You keep the original picture and sound quality, and your computer gets to skip encoding every frame again.

There’s a catch. If the editor can’t decode the video itself, putting that same video in an MP4 won’t help. That’s when I’d reach for [Convert](https://zenithw.space/en/convert). And if you care about subtitles or chapters, keep the original around until you’ve checked the result. Those extras can get lost along the way.

This is why I keep two buttons around for what looks like one job. Sometimes the most useful thing I can do for your CPU is leave it the hell alone.

## Where does my file go?

On the website, pasting a link starts a job on the server. Picking a file from your device gives us another option. For supported jobs, the browser can do the work itself.

Server processing is the default. If you choose **Only this device**, the job runs in a browser worker. If it fails, it stops there. **Prefer this device** gives you the option to upload the file after a local failure. You get to make that call.

One detail I like in the [worker code](scripts/local-media-worker.js) is that it opens the file it just made. It counts the tracks, checks their types and compares durations. When it’s copying tracks, it also checks that the codecs stayed the same.

That won’t tell you whether the singer’s lips line up perfectly with the audio. It can catch a missing audio track before you save the file.

## Why bother with a desktop app?

For one thing, I wanted downloads to run over my own connection. The public website has YouTube downloads disabled. The [desktop](desktop/) and [Android](https://github.com/boranseasonnew/zenithw-android) apps connect from your device, so what’s available depends on what the source allows from your connection.

I also wanted a smaller Windows installer. For [Desktop 5.0](desktop/releases/5.0.0.md), the Windows app switched from Electron to Rust and Tauri. The interface still uses HTML, CSS and JavaScript, with WebView2 handling the rendering on Windows. Rust manages the queue, files and external tools.

That brought the Windows installer down to about **116.5 MB, roughly 46% smaller than 4.2**. I’m pretty happy with that one. Sadly, Rust has yet to do anything about my Wi-Fi.

## A couple of things I want to be upfront about

AI writes a lot of the code here. I decide what to build, how it should behave and what needs another pass. I’m responsible for what ships. If the download bar lies to you, “the AI did it” would be a pretty lousy reply to your bug report.

As for money, I started ZenithW because I wanted to use it. Servers cost money, and I’d like to keep support voluntary. I have no interest in selling your data or making you subscribe to unlock the audio track you just spent the last five minutes waiting for.

And if you prefer cobalt, I get it. I still admire how easy it makes the whole thing feel.

If you try ZenithW and something bugs you, [tell me where you got stuck](https://github.com/boranseasonnew/zenithw/issues). Even “I clicked MP4 and got a silent video” gives me somewhere to start.

Oh, and yes, the little chick in the logo blinks. Give it six seconds. ❤️
