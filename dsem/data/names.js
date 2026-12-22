/* Made-up first names for the simulated people, so the text never shows codes like H081.
   The original code is kept as p.code. Every person here is simulated. */
(function () {
  var N = ['Asha','Bram','Chidi','Dana','Elif','Farid','Greta','Hiro','Ines','Jonas','Kavya','Leon','Mira','Nadia','Omar','Priya','Quinn','Rosa','Sami','Tara',
    'Uma','Viktor','Wren','Ximena','Yusuf','Zoe','Arjun','Bea','Carlos','Dilan','Esme','Felix','Gita','Hugo','Isla','Javi','Keiko','Luca','Maya','Nico',
    'Olga','Pablo','Rhea','Soren','Tomas','Ula','Vera','Wim','Yara','Zane','Aiko','Bilal','Cleo','Dev','Emil','Freya','Gael','Hana','Ivo','Jia',
    'Kofi','Lena','Malik','Nia','Oren','Pia','Rafael','Sana','Theo','Una','Vik','Wanjiru','Yuki','Ada','Benji','Caro','Dario','Eva','Femi','Gabi',
    'Hamid','Ida','Joao','Kira','Lars','Meera','Noor','Otto','Petra','Ravi','Sofia','Tobi','Uri','Vale','Willa','Xavi','Yaw','Zara','Anouk','Bodhi'];
  window.DIARY.people.forEach(function (p, i) { p.code = p.id; p.id = N[i % N.length]; });
})();
