export default function PixelIcon({
  name,
  size = 24,
  ...props
}) {
  const paths = {
    portrait: 'M4 3h16v18H4V3Zm3 3v12h10V6H7Zm4 1h3v4h-3V7Zm-2 7h7v3H9v-3Z',
    computer: 'M2 3h20v14h-8v3h4v2H6v-2h4v-3H2V3Zm3 3v8h14V6H5Zm2 2h5v2H7V8Z',
    book: 'M2 4h8l2 2 2-2h8v16h-8l-2 2-2-2H2V4Zm3 3v10h5l1 1V8l-1-1H5Zm9 0-1 1v10l1-1h5V7h-5Z',
    mail: 'M2 5h20v15H2V5Zm3 3 7 6 7-6H5Zm0 3v6h14v-6l-7 6-7-6Z',
    close: 'm5 3 7 7 7-7 2 2-7 7 7 7-2 2-7-7-7 7-2-2 7-7-7-7 2-2Z',
    globe: 'M8 2h8v2h4v4h2v8h-2v4h-4v2H8v-2H4v-4H2V8h2V4h4V2Zm1 3H7v4h2V5Zm2 0v4h2V5h-2Zm4 0v4h2V5h-2ZM5 11v2h4v-2H5Zm6 0v2h2v-2h-2Zm4 0v2h4v-2h-4ZM7 15v4h2v-4H7Zm4 0v4h2v-4h-2Zm4 0v4h2v-4h-2Z',
    code: 'm7 5 2 2-5 5 5 5-2 2-7-7 7-7Zm10 0 7 7-7 7-2-2 5-5-5-5 2-2Zm-5-3h3l-6 20H6l6-20Z',
    star: 'M10 1h4v6h3v3h6v4h-6v3h-3v6h-4v-6H7v-3H1v-4h6V7h3V1Z'
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d={paths[name] || paths.star} /></svg>;
}
