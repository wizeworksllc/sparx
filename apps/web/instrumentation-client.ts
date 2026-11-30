// Next runs this file before the app hydrates, so it is the one place that
// lands ahead of react-dom.
//
// WizeLens: React reports every commit to a global hook that react-dom reads
// once, when it loads, so the hook goes in on every page. Render stats leave
// the page only when its server traces it; see components/wizelens.tsx.

import '@wizeworks/lens-react/install';
