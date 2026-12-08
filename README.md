# Portfolio — Tom Deleau                                                                                        
                                                                                                                  
  Portfolio personnel en HTML, CSS et JavaScript, sans framework ni build.                                        
  Étudiant en 2ᵉ année de BUT Informatique, à la recherche d'un stage à partir du **12/04/2027**.                 
                                                                                                                  
  ## Pages                                                                                                        
                                                                                                                  
  | Page | Fichier | Contenu |                                                                                    
  |---|---|---|                                                                                                   
  | Accueil | `www/public/main.html` | Présentation rapide, contact, CV, menu principal |                         
  | Présentation | `www/public/presentation.html` | Parcours, formation, langues, qualités |                      
  | Compétences | `www/public/competences.html` | Langages, outils, systèmes |                                    
  | Projets | `www/public/projets.html` | Projets personnels et universitaires |                                  
  | Contact | `www/public/contact.html` | Formulaire (ouvre le client mail), LinkedIn, GitHub |                   
                                                                                                                  
  ## Lancer le site en local                                                                                      
                                                                                                                  
  Aucune installation nécessaire. Depuis la racine du projet :                                                    
                                                                                                                  
  ```bash                                                                                                         
  python3 -m http.server 8000                                                                                     
  ```                                                                                                             
                                                                                                                  
  Puis ouvrir http://localhost:8000/www/public/main.html                                                          
  ## Structure                                                                                                    
                                                                                                                  
  ```                                                                                                             
  www/public/          Pages HTML                                                                                 
  ressource/                                                                                                      
    style/main.css     Tout le style du site                                                                      
    script/main.js     Formulaire de contact                                                                      
    image/             Fonds des pages (exportés en .webp)                                                        
    font/              Polices hébergées en local                                                                 
    *.vectorcraft      Sources des fonds, à ouvrir dans VectorCraft                                               
    cv.pdf             CV téléchargeable                                                                          
  ```                                                                                                             
                                                                                                                  
  ## Modifier le contenu                                                                                          
                                                                                                                  
  - **Textes et projets** : directement dans les fichiers HTML de `www/public/`.                                  
  - **Couleurs** : variables en haut de `ressource/style/main.css` (`--nuit`, `--bleu`, `--cyan`…).               
  - **Fonds des pages** : modifier le fichier `.vectorcraft` correspondant dans `ressource/`, puis l'exporter en  
  `.webp` dans `ressource/image/` avec le même nom.                                                               
  - **CV** : remplacer `ressource/cv.pdf`.                                                                        
  - **Menu** : il est recopié dans chaque page ; penser à le modifier dans les 5 fichiers.                        
                                                                                                                  
  ## Crédits                                                                                                      
                                                                                                                  
  - Polices **Anton** et **Barlow Condensed** : SIL Open Font License 1.1.                                        
  - Police **BM Space** : freeware, usage non commercial.                                                         
  - Fonds réalisés dans VectorCraft.                                                                              
                                                                                                                  
  ## Licence                                                                                                      
                                                                                                                  
  © 2026 Tom Deleau, tous droits réservés.                                                                        
  Toute copie ou réutilisation sans autorisation est interdite : voir [LICENSE](LICENSE).  
