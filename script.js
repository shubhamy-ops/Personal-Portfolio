          var tablinks = document.getElementsByClassName("tab-links");
                var tabcontents = document.getElementsByClassName("tab-content");

                function opentab(tabname, event) {
                    for (let link of tablinks) {
                        link.classList.remove("active-link");
                    }
                    for (let content of tabcontents) {
                        content.classList.remove("active-tab");
                    }
                    event.currentTarget.classList.add("active-link");
                    document.getElementById(tabname).classList.add("active-tab");
                }

         var sidemenu = document.getElementById("sidemenu");
                function openmenu() {
                    sidemenu.style.right = "0";
                }
                function closemenu() {
                    sidemenu.style.right = "-200px";

                }
          const scriptURL = 'https://script.google.com/macros/s/AKfycbwL7TxJWfD8Q3RD3LKDsaIhSkS8TlOkIp_AHywZ4ZmPUKinBBXvR2zB1f2JigQbGYu6/exec'
                const form = document.forms['submit-to-google-sheet']
                const msg = document.getElementById("msg")

                form.addEventListener('submit', e => {
                    e.preventDefault();
                    fetch(scriptURL, { method: 'POST', body: new FormData(form) })
                        .then(response => {
                            msg.innerHTML = "Message sent successfully";
                            setTimeout(() => {
                                msg.innerHTML = "";
                            }, 5000);
                            form.reset();
                        })
                        .catch(error => console.error('Error!', error.message));
                });