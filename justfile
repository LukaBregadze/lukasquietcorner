build:
    hugo --gc --minify --cleanDestinationDir

server:
    hugo server --disableFastRender --cleanDestinationDir --noHTTPCache
