'Criando codigos de iteração'

const contextoDeExecusão = () =>{

  const ul = document.getElementById('lista_musicas');
  const content_musicas = document.querySelector('#content_musicas');
  const nome_musica = document.getElementById('nome_musica');

  const display = document.querySelector('#display');
  const listaMusicas = document.querySelector('#lista_musicas');
  const span = document.querySelector('#span');
  const p = document.getElementById('p');

  const sem_son = document.querySelector('#sem_son');
  const content_list = document.querySelector('#content_list');

  const lista = {'A': 'musicas/3_Finer_Diana.mp3', 'B': 'musicas/viva.mp3', 'C':'musicas/6_Beat.mp3',  'D': 'musicas/a_cara_do_crime_4.mp3', 'E': 'musicas/cbg_cancun.mp3'};

  content_musicas.innerHTML = `<audio src="" id="" controls></audio>`  

  const ovindoMusica = (indice) =>{
    console.log(indice)
    let identificador = indice.target.id;
    console.log(identificador);
    if(identificador != sem_son){
       content_musicas.innerHTML = `<audio src="${lista[identificador]}" id="${identificador}" autoplay controls></audio>`;
       nome_musica.textContent = lista[identificador];
    }
  }

  const criandoListaDeMusicas = (texto) =>{
    let li = document.createElement('li');
    li.textContent = lista[texto];
    li.id = texto;
    ul.appendChild(li);
    li.addEventListener('click', ovindoMusica);
  }

  const pegandoIndices = () =>{
    Object.keys(lista).forEach( elemento => criandoListaDeMusicas(elemento))
  }

  span.textContent = '\u{1f449}';
  const monstrar = () =>{
    if(listaMusicas.style.display == 'none'){
      listaMusicas.style.display = 'block'; 
      p.textContent = 'Musicas';
      span.textContent = ' \u{1f447}';
      if(content_list.style.display == 'none'){
        content_list.style.display = 'block';
      }else{
        content_list.style.display = 'none'
      }
    }else{
      listaMusicas.style.display = 'none';
      p.textContent = 'Lista de musicas'
      content_list.style.display = 'none'
      span.textContent = '\u{1f449}';
    }
  }

  const fecharSom = () => content_musicas.innerHTML = `<audio src="" id="" controls></audio>` ; 


  pegandoIndices();
  display.addEventListener('click', monstrar);
  sem_son.addEventListener('click', fecharSom)
}

