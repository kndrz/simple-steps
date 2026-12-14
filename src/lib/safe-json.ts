/**
 * JSON for a `<script type="application/json">` block: "<" is escaped, so no text
 * (a lesson title with "</script>") can ever close the element and become HTML.
 */
export const jsonForScript = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');
