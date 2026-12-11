# myDictionaryApp

## Development

```bash
npm install
expo start
```

## Release (iOS — App Store)

Build production:

```bash
eas build --platform ios --profile production
```

Build + auto-submit to App Store Connect:

```bash
eas build --platform ios --profile production --auto-submit
```

Submit an existing build:

```bash
eas submit --platform ios --latest
```