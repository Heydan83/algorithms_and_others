<script>
	let message = '';

    function alphabetPosition(text) {
  let alphabet = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u',
        'v', 'w', 'x', 'y', 'z'];
  
  text = text.toLowerCase();
  
  let newText = '';
  
  for (let i = 0; i < text.length; i++) {
    let position = alphabet.indexOf(text.charAt(i));
    let validChar = -1;
    
    if (position > -1) {
      validChar = validChar + 1;
      newText = validChar > 0 ? newText + ' ' + (position + 1).toString() : newText + (position + 1).toString();      
    }
  }
  
  console.log(newText);
}
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>
<button onclick={() => alphabetPosition('The sunset sets at twelve o\' clock.')}
	>Test function</button
>
<p>Result: {message}</p>
