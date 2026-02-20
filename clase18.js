//Renderizar el mensaje dentro de un div
//Si el mennsaje es vip deberia tener la class='vip' que debe hacer algun cambio visual, por ejemplo el texto resaltado (text-shadow)
//Si isPinned es verdadero el mensaje debera tener algun texto en alguna parte que indique que esta marcado (puede ser un icono o y mas recomendable un texto que diga 'marcado')
//(Opcional) hacer el renderizado de los attachments (archivos adjuntos) abajo del mensaje (Aclaracion: Todos los attachments seran imagenes )
<script>

    const message = {
        id: 1,
    sender_name: 'pepe',
    text: 'Hola que tal',
    isVip: true,
    isPinned: true,
    attachments: [
    'https://scontent.ffdo4-1.fna.fbcdn.net/v/t39.30808-6/480830852_1195733161920624_3504195831939762763_n.jpg?stp=dst-jpg_s640x640_tt6&_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeF71kLQYUCR_Gi8O-0uY_QkpFjlGkaInKykWOUaRoicrJz-sO4IXu_EEggveYKPDWnrvcP2O_y1zlaECtB5_kdV&_nc_ohc=kJbeISkFpSsQ7kNvwHyrJeD&_nc_oc=AdmOhv4EIxdYVULy7zh9JXz3-gJU3I8Nj7rx7bAcUAdZQFkI5aD74bnSb3iuQnXbXSBeLzzaNhnLaHFVttC8nyHR&_nc_zt=23&_nc_ht=scontent.ffdo4-1.fna&_nc_gid=8iEY8252STYCLmQWhR82iQ&oh=00_Afor4NGAgAgLGbA2aSts3O_3OT7_xHa5Po1qEQe0FC9pFg&oe=696CC732',

    ]
}'

    const container = document.getElementById("message");

    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message");
    // Renderizar el mensaje dentro de un div
    // Si el mensaje es VIP debe tener la clase 'vip' para estilos
    // Si isPinned es verdadero se muestra un texto indicando que está marcado
    // (Opcional) renderizar attachments (imágenes) debajo del mensaje

    const message = {
      id: 1,
      sender_name: 'pepe',
      text: 'Hola que tal',
      isVip: true,
      isPinned: true,
      attachments: [
        'https://scontent.ffdo4-1.fna.fbcdn.net/v/t39.30808-6/480830852_1195733161920624_3504195831939762763_n.jpg?stp=dst-jpg_s640x640_tt6&_nc_cat=108&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeF71kLQYUCR_Gi8O-0uY_QkpFjlGkaInKykWOUaRoicrJz-sO4IXu_EEggveYKPDWnrvcP2O_y1zlaECtB5_kdV&_nc_ohc=kJbeISkFpSsQ7kNvwHyrJeD&_nc_oc=AdmOhv4EIxdYVULy7zh9JXz3-gJU3I8Nj7rx7bAcUAdZQFkI5aD74bnSb3iuQnXbXSBeLzzaNhnLaHFVttC8nyHR&_nc_zt=23&_nc_ht=scontent.ffdo4-1.fna&_nc_gid=8iEY8252STYCLmQWhR82iQ&oh=00_Afor4NGAgAgLGbA2aSts3O_3OT7_xHa5Po1qEQe0FC9pFg&oe=696CC732'
      ]
    };

    const container = document.getElementById('message');

    if (container) {
      const messageDiv = document.createElement('div');
      messageDiv.classList.add('message');
      if (message.isVip) {
        messageDiv.classList.add('vip');
      }

      messageDiv.innerHTML = `
        <strong>${message.sender_name}</strong>
        <p>${message.text}</p>
      `;

      if (message.isPinned) {
        const pinnedText = document.createElement('div');
        pinnedText.classList.add('pinned');
        pinnedText.textContent = '📌 Mensaje marcado';
        messageDiv.appendChild(pinnedText);
      }

      if (message.attachments && message.attachments.length > 0) {
        const attachmentsDiv = document.createElement('div');
        attachmentsDiv.classList.add('attachments');

        message.attachments.forEach(imgUrl => {
          const img = document.createElement('img');
          img.src = imgUrl;
          attachmentsDiv.appendChild(img);
        });

        messageDiv.appendChild(attachmentsDiv);
      }

      container.appendChild(messageDiv);
    }