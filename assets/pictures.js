document.querySelectorAll('.original a > img').forEach(image => {
  const showLink = () => image.replaceWith(image.alt);
  image.addEventListener('error', showLink, { once: true });
  // A cached failure may predate this deferred script.
  if (image.complete && !image.naturalWidth) showLink();
});
