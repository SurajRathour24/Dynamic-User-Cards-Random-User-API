function userProfiles() {
        
        fetch("https://randomuser.me/api/?results=6")
          .then((rawData) => {
            return rawData.json();
          })
          .then((data) => {
             let container = document.getElementById("cardContainer");
         container.innerHTML = "";
            data.results.forEach((user)=>{
                // console.log(user)
                

            /* Card */
            const card = document.createElement("div");
            card.className =
              "bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-6 shadow-xl hover:scale-[1.02] transition";

            /* Top Section */
            const top = document.createElement("div");
            top.className = "flex items-center gap-4";

            const img = document.createElement("img");
            img.src = user.picture.medium;
            
            img.className = "w-16 h-16 rounded-full border-2 border-indigo-500";

            const info = document.createElement("div");

            const name = document.createElement("h2");
            name.className = "text-lg font-semibold";
            name.textContent = user.name.first + " " + user.name.last;

            const email = document.createElement("p");
            email.className = "text-sm text-gray-400";
            email.textContent = user.email;

            info.appendChild(name);
            info.appendChild(email);

            top.appendChild(img);
            top.appendChild(info);

            /* Divider */
            const divider = document.createElement("div");
            divider.className = "my-4 border-t border-white/10";

            /* Details Section */
            const details = document.createElement("div");
            details.className = "space-y-2 text-sm";

            /* Gender */
            const genderRow = document.createElement("p");
            genderRow.className = "flex justify-between";

            const genderLabel = document.createElement("span");
            genderLabel.className = "text-gray-400";
            genderLabel.textContent = "Gender";

            const genderValue = document.createElement("span");
            genderValue.textContent = "Male";

            genderRow.appendChild(genderLabel);
            genderRow.appendChild(genderValue);

            /* User ID */
            const idRow = document.createElement("p");
            idRow.className = "flex justify-between";

            const idLabel = document.createElement("span");
            idLabel.className = "text-gray-400";
            idLabel.textContent = "User ID";

            const idValue = document.createElement("span");
            if(user.id.name && user.id.value ){
                idValue.textContent = user.id.name;
            }
            else{
                idValue.textContent = 'Waiting...'
            }

            idRow.appendChild(idLabel);
            idRow.appendChild(idValue);

            /* DOJ */
            const dojRow = document.createElement("p");
            dojRow.className = "flex justify-between";

            const dojLabel = document.createElement("span");
            dojLabel.className = "text-gray-400";
            dojLabel.textContent = "Age";

            const dojValue = document.createElement("span");
            dojValue.textContent = user.dob.age;

            dojRow.appendChild(dojLabel);
            dojRow.appendChild(dojValue);

            /* Append details */
            details.appendChild(genderRow);
            details.appendChild(idRow);
            details.appendChild(dojRow);

            /* Final Assembly */
            card.appendChild(top);
            card.appendChild(divider);
            card.appendChild(details);

            container.appendChild(card);
            })
          })
          .catch((err) => {
            console.log(err);
          });
      }
      userProfiles();

      let reloadBtn = document.querySelector('.primary-btn');
      reloadBtn.addEventListener('click', function(){
        userProfiles();
      })
