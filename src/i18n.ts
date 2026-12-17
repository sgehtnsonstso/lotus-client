import uiLocales from "./ui-locales.json";
export const languages = [["de", "Deutsch"], ["en", "English"], ["fr", "Français"], ["es", "Español"], ["it", "Italiano"], ["pt", "Português"], ["pl", "Polski"], ["ru", "Русский"]];
const dictionary:Record<string,string[]> = {"Installierte Addons": ["Installed addons", "Addons installés", "Addons instalados", "Addon installati", "Addons instalados", "Zainstalowane dodatki", "Установленные аддоны"], "Suche läuft…": ["Searching…", "Recherche…", "Buscando…", "Ricerca…", "A pesquisar…", "Wyszukiwanie…", "Поиск…"], "CurseForge-Addon-Suche": ["CurseForge addon search", "Recherche d’addons CurseForge", "Búsqueda de addons de CurseForge", "Ricerca addon CurseForge", "Pesquisa de addons CurseForge", "Wyszukiwanie dodatków CurseForge", "Поиск аддонов CurseForge"], "Suchbegriff eingeben. Ein API-Key ist erforderlich.": ["Enter a search term. An API key is required.", "Saisissez un terme. Une clé API est requise.", "Introduce un término. Se requiere una clave API.", "Inserisci un termine. È necessaria una chiave API.", "Introduza um termo. É necessária uma chave API.", "Wpisz frazę. Wymagany jest klucz API.", "Введите запрос. Требуется ключ API."], "Zurück": ["Back", "Retour", "Atrás", "Indietro", "Voltar", "Wstecz", "Назад"], "Bibliothek": ["Library", "Bibliothèque", "Biblioteca", "Libreria", "Biblioteca", "Biblioteka", "Библиотека"], "Startseite": ["Home", "Accueil", "Inicio", "Home", "Início", "Strona główna", "Главная"], "Meine Addons": ["My addons", "Mes addons", "Mis addons", "I miei addon", "Meus addons", "Moje dodatki", "Мои аддоны"], "Deine Addons": ["Your addons", "Vos addons", "Tus addons", "I tuoi addon", "Seus addons", "Twoje dodatki", "Ваши аддоны"], "Entdecken": ["Discover", "Découvrir", "Descubrir", "Scopri", "Descobrir", "Odkrywaj", "Обзор"], "Einstellungen": ["Settings", "Paramètres", "Ajustes", "Impostazioni", "Configurações", "Ustawienia", "Настройки"], "Sprache": ["Language", "Langue", "Idioma", "Lingua", "Idioma", "Język", "Язык"], "Mehr laden": ["Load more", "Charger plus", "Cargar más", "Carica altro", "Carregar mais", "Załaduj więcej", "Загрузить ещё"], "Addons pro Seite": ["addons per page", "addons par page", "addons por página", "addon per pagina", "addons por página", "dodatków na stronę", "аддонов на страницу"], "Spielen": ["Play", "Jouer", "Jugar", "Gioca", "Jogar", "Graj", "Играть"], "Beenden": ["Stop", "Arrêter", "Detener", "Ferma", "Parar", "Zatrzymaj", "Остановить"], "Läuft": ["Running", "En cours", "En ejecución", "In esecuzione", "Em execução", "Uruchomiono", "Запущено"], "Installieren": ["Install", "Installer", "Instalar", "Installa", "Instalar", "Zainstaluj", "Установить"], "Löschen": ["Delete", "Supprimer", "Eliminar", "Elimina", "Excluir", "Usuń", "Удалить"], "Suchen": ["Search", "Rechercher", "Buscar", "Cerca", "Pesquisar", "Szukaj", "Поиск"], "Alle Kategorien": ["All categories", "Toutes les catégories", "Todas las categorías", "Tutte le categorie", "Todas as categorias", "Wszystkie kategorie", "Все категории"], "Alle Spielversionen": ["All game versions", "Toutes les versions", "Todas las versiones", "Tutte le versioni", "Todas as versões", "Wszystkie wersje", "Все версии"], "Alle Flavors": ["All flavors", "Toutes les variantes", "Todas las variantes", "Tutte le varianti", "Todas as variantes", "Wszystkie odmiany", "Все варианты"], "Aktives Profil": ["Active profile", "Profil actif", "Perfil activo", "Profilo attivo", "Perfil ativo", "Aktywny profil", "Активный профиль"], "Updates verfügbar": ["Updates available", "Mises à jour disponibles", "Actualizaciones disponibles", "Aggiornamenti disponibili", "Atualizações disponíveis", "Dostępne aktualizacje", "Доступны обновления"], "Fehlerlog": ["Error log", "Journal d’erreurs", "Registro de errores", "Registro errori", "Registro de erros", "Dziennik błędów", "Журнал ошибок"], "Beschreibung": ["Description", "Description", "Descripción", "Descrizione", "Descrição", "Opis", "Описание"], "Authoren": ["Authors", "Auteurs", "Autores", "Autori", "Autores", "Autorzy", "Авторы"], "Versionen": ["Versions", "Versions", "Versiones", "Versioni", "Versões", "Wersje", "Версии"], "Darstellung": ["Appearance", "Apparence", "Apariencia", "Aspetto", "Aparência", "Wygląd", "Внешний вид"], "Animationen": ["Animations", "Animations", "Animaciones", "Animazioni", "Animações", "Animacje", "Анимации"], "Hintergrundbilder": ["Background images", "Images de fond", "Fondos", "Sfondi", "Imagens de fundo", "Tła", "Фоновые изображения"], "Addon-Verwaltung": ["Addon management", "Gestion des addons", "Gestión de addons", "Gestione addon", "Gestão de addons", "Zarządzanie dodatkami", "Управление аддонами"], "Abbrechen": ["Cancel", "Annuler", "Cancelar", "Annulla", "Cancelar", "Anuluj", "Отмена"], "Kopieren": ["Copy", "Copier", "Copiar", "Copia", "Copiar", "Kopiuj", "Копировать"], "Leeren": ["Clear", "Effacer", "Limpiar", "Svuota", "Limpar", "Wyczyść", "Очистить"], "Öffnen": ["Open", "Ouvrir", "Abrir", "Apri", "Abrir", "Otwórz", "Открыть"], "Mehr": ["More", "Plus", "Más", "Altro", "Mais", "Więcej", "Ещё"], "Alle": ["All", "Tous", "Todos", "Tutti", "Todos", "Wszystkie", "Все"], "Aktiv": ["Enabled", "Activé", "Activo", "Attivo", "Ativo", "Aktywne", "Включено"], "Inaktiv": ["Disabled", "Désactivé", "Inactivo", "Inattivo", "Inativo", "Nieaktywne", "Отключено"], "Deaktiviert": ["Disabled", "Désactivé", "Desactivado", "Disattivato", "Desativado", "Wyłączone", "Отключено"], "ZIP importieren": ["Import ZIP", "Importer ZIP", "Importar ZIP", "Importa ZIP", "Importar ZIP", "Importuj ZIP", "Импорт ZIP"], "Updates prüfen": ["Check updates", "Vérifier les mises à jour", "Buscar actualizaciones", "Verifica aggiornamenti", "Verificar atualizações", "Sprawdź aktualizacje", "Проверить обновления"], "Installationen suchen": ["Find installations", "Rechercher les installations", "Buscar instalaciones", "Cerca installazioni", "Buscar instalações", "Znajdź instalacje", "Найти установки"], "Keine Treffer gefunden.": ["No results found.", "Aucun résultat.", "Sin resultados.", "Nessun risultato.", "Sem resultados.", "Brak wyników.", "Ничего не найдено."], "CurseForge durchsuchen…": ["Search CurseForge…", "Rechercher sur CurseForge…", "Buscar en CurseForge…", "Cerca su CurseForge…", "Pesquisar CurseForge…", "Szukaj w CurseForge…", "Поиск CurseForge…"], "Installierte Addons filtern…": ["Filter installed addons…", "Filtrer les addons installés…", "Filtrar addons instalados…", "Filtra addon installati…", "Filtrar addons instalados…", "Filtruj zainstalowane dodatki…", "Фильтр установленных аддонов…"]};
Object.assign(dictionary,{"Rüstung durch Gegenstände": ["Armor from items", "Armure des objets", "Armadura de objetos", "Armatura dagli oggetti", "Armadura de itens", "Pancerz z przedmiotów", "Броня от предметов"], "Kritischer Treffer (Nahkampf)": ["Melee critical strike", "Critique en mêlée", "Crítico cuerpo a cuerpo", "Critico in mischia", "Crítico corpo a corpo", "Krytyk w zwarciu", "Критический удар в ближнем бою"], "Kritischer Treffer (Angriffe)": ["Attack critical strike", "Critique des attaques", "Crítico de ataques", "Critico degli attacchi", "Crítico de ataques", "Krytyk ataków", "Критический удар атак"], "Kritischer Treffer (Zauber und Angriffe)": ["Spell and attack critical strike", "Critique des sorts et attaques", "Crítico de hechizos y ataques", "Critico di magie e attacchi", "Crítico de feitiços e ataques", "Krytyk zaklęć i ataków", "Критический удар заклинаний и атак"], "Trefferchance (Zauber)": ["Spell hit chance", "Toucher des sorts", "Golpe con hechizos", "Probabilità di colpire con magie", "Acerto de feitiços", "Trafienie zaklęciami", "Меткость заклинаний"], "Alle erlernten Talente": ["All learned talents", "Tous les talents appris", "Todos los talentos aprendidos", "Tutti i talenti appresi", "Todos os talentos aprendidos", "Wszystkie poznane talenty", "Все изученные таланты"]});
export function translate(lang:string,key:string){return lang === "de" ? key : dictionary[key]?.[["en", "fr", "es", "it", "pt", "pl", "ru"].indexOf(lang)] || dictionary[key]?.[0] || key;}

Object.assign(dictionary,{"Mehr anzeigen":["Show more","Afficher plus","Mostrar más","Mostra altro","Mostrar mais","Pokaż więcej","Показать ещё"],"Allgemein":["General","Général","General","Generale","Geral","Ogólne","Общие"],"Design":["Theme","Thème","Tema","Tema","Tema","Motyw","Тема"]});
Object.assign(dictionary,{"Diagnoseprotokoll":["Diagnostic log","Journal de diagnostic","Registro de diagnóstico","Registro diagnostico","Registo de diagnóstico","Dziennik diagnostyczny","Журнал диагностики"],"Protokoll kopiert":["Log copied","Journal copié","Registro copiado","Registro copiato","Registo copiado","Skopiowano dziennik","Журнал скопирован"],"Protokoll gespeichert":["Log saved","Journal enregistré","Registro guardado","Registro salvato","Registo guardado","Zapisano dziennik","Журнал сохранён"],"Ordner öffnen":["Open folder","Ouvrir le dossier","Abrir carpeta","Apri cartella","Abrir pasta","Otwórz folder","Открыть папку"],"Keine Fehler in dieser Sitzung.":["No errors this session.","Aucune erreur durant cette session.","Sin errores en esta sesión.","Nessun errore in questa sessione.","Sem erros nesta sessão.","Brak błędów w tej sesji.","Нет ошибок в этом сеансе."]});

Object.assign(dictionary,{"Logs":["Logs","Journaux","Registros","Log","Registos","Logi","Журнал"],"Module":["Modules","Modules","Módulos","Moduli","Módulos","Moduły","Модули"]});

Object.assign(dictionary,{"Schließen":["Close","Fermer","Cerrar","Chiudi","Fechar","Zamknij","Закрыть"],"Speichern":["Save","Enregistrer","Guardar","Salva","Guardar","Zapisz","Сохранить"],"Weiter":["Continue","Continuer","Continuar","Continua","Continuar","Dalej","Продолжить"],"Hinzufügen":["Add","Ajouter","Añadir","Aggiungi","Adicionar","Dodaj","Добавить"],"Ändern":["Change","Modifier","Cambiar","Modifica","Alterar","Zmień","Изменить"],"Prüfen":["Check","Vérifier","Comprobar","Verifica","Verificar","Sprawdź","Проверить"],"Standard":["Default","Par défaut","Predeterminado","Predefinito","Predefinição","Domyślne","По умолчанию"],"Fehler":["Errors","Erreurs","Errores","Errori","Erros","Błędy","Ошибки"],"Alle Quellen":["All sources","Toutes les sources","Todas las fuentes","Tutte le fonti","Todas as fontes","Wszystkie źródła","Все источники"],"Lokal":["Local","Local","Local","Locale","Local","Lokalne","Локальные"],"Spielordner":["Game folder","Dossier du jeu","Carpeta del juego","Cartella del gioco","Pasta do jogo","Folder gry","Папка игры"],"Addon-Ordner":["Addon folder","Dossier des addons","Carpeta de addons","Cartella addon","Pasta de addons","Folder dodatków","Папка аддонов"],"Filter zurücksetzen":["Reset filters","Réinitialiser les filtres","Restablecer filtros","Reimposta filtri","Repor filtros","Resetuj filtry","Сбросить фильтры"],"Auswahl aufheben":["Clear selection","Annuler la sélection","Borrar selección","Deseleziona","Limpar seleção","Wyczyść wybór","Снять выделение"],"Alle auswählen":["Select all","Tout sélectionner","Seleccionar todo","Seleziona tutto","Selecionar tudo","Zaznacz wszystko","Выбрать всё"],"Lokale Addons anzeigen":["Show local addons","Afficher les addons locaux","Mostrar addons locales","Mostra addon locali","Mostrar addons locais","Pokaż lokalne dodatki","Показать локальные аддоны"],"Neu einlesen":["Rescan","Analyser à nouveau","Volver a escanear","Scansiona di nuovo","Analisar novamente","Skanuj ponownie","Сканировать снова"],"Meist heruntergeladen":["Most downloaded","Les plus téléchargés","Más descargados","Più scaricati","Mais descarregados","Najczęściej pobierane","Самые скачиваемые"],"Beliebtheit":["Popularity","Popularité","Popularidad","Popolarità","Popularidade","Popularność","Популярность"],"Zuletzt aktualisiert":["Recently updated","Récemment mis à jour","Actualizados recientemente","Aggiornati di recente","Atualizados recentemente","Ostatnio aktualizowane","Недавно обновлённые"],"Kategorie":["Category","Catégorie","Categoría","Categoria","Categoria","Kategoria","Категория"],"Spielversion":["Game version","Version du jeu","Versión del juego","Versione del gioco","Versão do jogo","Wersja gry","Версия игры"],"Keine Beschreibung verfügbar.":["No description available.","Aucune description disponible.","No hay descripción disponible.","Nessuna descrizione disponibile.","Sem descrição disponível.","Brak opisu.","Описание отсутствует."],"Nicht installiert":["Not installed","Non installé","No instalado","Non installato","Não instalado","Nie zainstalowano","Не установлено"],"Nicht kompatibel":["Incompatible","Incompatible","Incompatible","Incompatibile","Incompatível","Niezgodne","Несовместимо"],"Installierte Version":["Installed version","Version installée","Versión instalada","Versione installata","Versão instalada","Zainstalowana wersja","Установленная версия"],"Verfügbares Update":["Available update","Mise à jour disponible","Actualización disponible","Aggiornamento disponibile","Atualização disponível","Dostępna aktualizacja","Доступное обновление"],"Installation fehlgeschlagen":["Installation failed","Échec de l’installation","Error de instalación","Installazione non riuscita","Falha na instalação","Instalacja nieudana","Ошибка установки"],"Downloadseite öffnen":["Open download page","Ouvrir la page de téléchargement","Abrir página de descarga","Apri pagina di download","Abrir página de download","Otwórz stronę pobierania","Открыть страницу загрузки"],"Addon deinstallieren?":["Uninstall addon?","Désinstaller l’addon ?","¿Desinstalar addon?","Disinstallare addon?","Desinstalar addon?","Odinstalować dodatek?","Удалить аддон?"],"API-Key löschen":["Delete API key","Supprimer la clé API","Eliminar clave API","Elimina chiave API","Eliminar chave API","Usuń klucz API","Удалить ключ API"],"API-Key speichern":["Save API key","Enregistrer la clé API","Guardar clave API","Salva chiave API","Guardar chave API","Zapisz klucz API","Сохранить ключ API"],"Oberflächengröße":["Interface scale","Échelle de l’interface","Escala de interfaz","Scala interfaccia","Escala da interface","Skala interfejsu","Масштаб интерфейса"],"UI und Text skalieren":["Scale UI and text","Ajuster l’interface et le texte","Escalar interfaz y texto","Ridimensiona interfaccia e testo","Ajustar interface e texto","Skaluj interfejs i tekst","Масштаб интерфейса и текста"],"Spiel & Battle.net":["Game & Battle.net","Jeu et Battle.net","Juego y Battle.net","Gioco e Battle.net","Jogo e Battle.net","Gra i Battle.net","Игра и Battle.net"],"CurseForge & Diagnose":["CurseForge & diagnostics","CurseForge et diagnostic","CurseForge y diagnóstico","CurseForge e diagnostica","CurseForge e diagnóstico","CurseForge i diagnostyka","CurseForge и диагностика"],"Client beim Spielstart minimieren":["Minimize client on game start","Réduire le lanceur au démarrage du jeu","Minimizar al iniciar el juego","Minimizza all’avvio del gioco","Minimizar ao iniciar o jogo","Minimalizuj przy uruchomieniu gry","Свернуть при запуске игры"],"Downloads laufen im Hintergrund weiter.":["Downloads continue in the background.","Les téléchargements continuent en arrière-plan.","Las descargas continúan en segundo plano.","I download continuano in background.","Os downloads continuam em segundo plano.","Pobieranie trwa w tle.","Загрузки продолжаются в фоне."],"Suche löschen":["Clear search","Effacer la recherche","Borrar búsqueda","Cancella ricerca","Limpar pesquisa","Wyczyść wyszukiwanie","Очистить поиск"],"Keine passenden Einstellungen gefunden.":["No matching settings found.","Aucun paramètre correspondant.","No se encontraron ajustes.","Nessuna impostazione corrispondente.","Nenhuma configuração encontrada.","Nie znaleziono ustawień.","Настройки не найдены."],"Keine Treffer":["No matches","Aucun résultat","Sin resultados","Nessun risultato","Sem resultados","Brak wyników","Нет результатов"],"Neu laden":["Reload","Recharger","Recargar","Ricarica","Recarregar","Załaduj ponownie","Перезагрузить"],"Im Browser öffnen":["Open in browser","Ouvrir dans le navigateur","Abrir en navegador","Apri nel browser","Abrir no navegador","Otwórz w przeglądarce","Открыть в браузере"],"Aktualisieren":["Refresh","Actualiser","Actualizar","Aggiorna","Atualizar","Odśwież","Обновить"],"Heute":["Today","Aujourd’hui","Hoy","Oggi","Hoje","Dzisiaj","Сегодня"],"Letzte 7 Tage":["Last 7 days","7 derniers jours","Últimos 7 días","Ultimi 7 giorni","Últimos 7 dias","Ostatnie 7 dni","Последние 7 дней"],"Letzte 30 Tage":["Last 30 days","30 derniers jours","Últimos 30 días","Ultimi 30 giorni","Últimos 30 dias","Ostatnie 30 dni","Последние 30 дней"],"Artikel lesen":["Read article","Lire l’article","Leer artículo","Leggi articolo","Ler artigo","Czytaj artykuł","Читать статью"],"Keine Kategorien gefunden.":["No categories found.","Aucune catégorie trouvée.","No se encontraron categorías.","Nessuna categoria trovata.","Nenhuma categoria encontrada.","Nie znaleziono kategorii.","Категории не найдены."]});
export function uiText(key:string){return translate(document.documentElement.lang || "de",key)}

Object.assign(dictionary,{"Wird aktualisiert …":["Refreshing …","Actualisation …","Actualizando …","Aggiornamento …","Atualizando …","Odświeżanie …","Обновление …"],"Addon-Liste erfolgreich aktualisiert.":["Addon list refreshed successfully.","Liste des addons actualisée.","Lista de addons actualizada.","Elenco addon aggiornato.","Lista de addons atualizada.","Lista dodatków odświeżona.","Список аддонов обновлён."]});

Object.assign(dictionary,{"Liste aktualisieren":["Refresh list","Actualiser la liste","Actualizar lista","Aggiorna elenco","Atualizar lista","Odśwież listę","Обновить список"],"Addon-Liste aktualisiert. Update-Prüfung ohne API-Key nicht verfügbar.":["Addon list refreshed. Update check unavailable without API key.","Liste actualisée. Vérification indisponible sans clé API.","Lista actualizada. Sin clave API no se pueden buscar actualizaciones.","Elenco aggiornato. Verifica non disponibile senza chiave API.","Lista atualizada. Verificação indisponível sem chave API.","Lista odświeżona. Sprawdzanie aktualizacji wymaga klucza API.","Список обновлён. Для проверки обновлений нужен ключ API."]});

Object.assign(dictionary,{"Alle Addons updaten":["Update all addons","Mettre à jour tous les addons","Actualizar todos los addons","Aggiorna tutti gli addon","Atualizar todos os addons","Aktualizuj wszystkie addony","Обновить все аддоны"],"Addons werden aktualisiert …":["Updating addons …","Mise à jour des addons …","Actualizando addons …","Aggiornamento addon …","Atualizando addons …","Aktualizowanie addonów …","Обновление аддонов …"]});
Object.assign(dictionary,{
"Mehrfach installierte Addons":["Duplicate addons","Addons en double","Addons duplicados","Addon duplicati","Addons duplicados","Powielone dodatki","Дубликаты аддонов"],
"Markierte Versionen bleiben erhalten. Nicht markierte Ordner werden endgültig gelöscht.":["Checked versions are kept. Unchecked folders are permanently deleted.","Les versions cochées sont conservées. Les dossiers décochés sont supprimés définitivement.","Se conservan las versiones marcadas. Las carpetas desmarcadas se eliminan definitivamente.","Le versioni selezionate vengono mantenute. Le cartelle deselezionate vengono eliminate definitivamente.","As versões marcadas são mantidas. As pastas desmarcadas são eliminadas permanentemente.","Zaznaczone wersje zostaną zachowane. Odznaczone foldery zostaną trwale usunięte.","Отмеченные версии сохраняются. Неотмеченные папки удаляются навсегда."],
"Behalten":["Keep","Conserver","Conservar","Mantieni","Manter","Zachowaj","Сохранить"],
"Auswahl bestätigen":["Confirm selection","Confirmer la sélection","Confirmar selección","Conferma selezione","Confirmar seleção","Potwierdź wybór","Подтвердить выбор"],
"Duplikate konnten nicht gelöscht werden.":["Could not delete duplicates.","Impossible de supprimer les doublons.","No se pudieron eliminar los duplicados.","Impossibile eliminare i duplicati.","Não foi possível eliminar os duplicados.","Nie udało się usunąć duplikatów.","Не удалось удалить дубликаты."]});

Object.assign(dictionary,{"Verlinktes Addon konnte nicht geöffnet werden.":["Could not open linked addon.","Impossible d’ouvrir l’addon lié.","No se pudo abrir el addon enlazado.","Impossibile aprire l’addon collegato.","Não foi possível abrir o addon associado.","Nie udało się otworzyć powiązanego addonu.","Не удалось открыть связанный аддон."]});

Object.assign(dictionary,{"Wird installiert":["Installing","Installation en cours","Instalando","Installazione in corso","A instalar","Instalowanie","Установка"]});

Object.assign(dictionary,{"Fortsetzen":["Resume","Reprendre","Reanudar","Riprendi","Retomar","Wznów","Продолжить"],"Pausieren":["Pause","Mettre en pause","Pausar","Metti in pausa","Pausar","Wstrzymaj","Приостановить"],"Abbrechen":["Cancel","Annuler","Cancelar","Annulla","Cancelar","Anuluj","Отмена"]});

Object.assign(dictionary,{"Downloads noch nicht abgeschlossen": ["Downloads not finished", "Téléchargements non terminés", "Descargas sin finalizar", "Download non completati", "Transferências não concluídas", "Pobieranie niezakończone", "Загрузки не завершены"], "Downloads oder Installationen sind noch nicht abgeschlossen. Beim Beenden werden laufende Vorgänge unterbrochen. Möchtest du die App trotzdem beenden?": ["Downloads or installations are still pending. Exiting will interrupt ongoing tasks. Do you still want to exit?", "Des téléchargements ou installations sont encore en cours. Quitter interrompra les opérations. Voulez-vous vraiment quitter ?", "Hay descargas o instalaciones pendientes. Salir interrumpirá las tareas. ¿Quieres salir de todos modos?", "Ci sono download o installazioni in sospeso. Uscire interromperà le operazioni. Vuoi uscire comunque?", "Há transferências ou instalações pendentes. Sair interromperá as operações. Pretende sair mesmo assim?", "Pobieranie lub instalowanie nie zostało zakończone. Zamknięcie przerwie operacje. Czy mimo to chcesz zakończyć?", "Загрузки или установки ещё не завершены. Выход прервёт текущие операции. Всё равно выйти?"], "App geöffnet lassen": ["Keep app open", "Garder l’application ouverte", "Mantener la aplicación abierta", "Mantieni aperta l’app", "Manter a aplicação aberta", "Pozostaw aplikację otwartą", "Оставить приложение открытым"], "Trotzdem beenden": ["Exit anyway", "Quitter quand même", "Salir de todos modos", "Esci comunque", "Sair mesmo assim", "Zakończ mimo to", "Всё равно выйти"]});



Object.assign(dictionary,{"Arsenal":["Armory","Armurerie","Armería","Armeria","Armaria","Zbrojownia","Оружейная"],"Spielversion":["Game version","Version du jeu","Versión del juego","Versione di gioco","Versão do jogo","Wersja gry","Версия игры"]});

Object.assign(dictionary, {"Addon-Vorgänge laufen noch": ["Addon operations still running", "Opérations d’addons en cours", "Operaciones de addons en curso", "Operazioni degli addon in corso", "Operações de addons em curso", "Operacje dodatków w toku", "Операции с аддонами ещё выполняются"], "Downloads, Installationen oder Aktualisierungen laufen noch. Beim Beenden werden diese Vorgänge unterbrochen. Möchtest du die App trotzdem beenden?": ["Downloads, installations or updates are still running. Exiting will interrupt these operations. Do you still want to exit?", "Des téléchargements, installations ou mises à jour sont en cours. Quitter interrompra ces opérations. Voulez-vous vraiment quitter ?", "Hay descargas, instalaciones o actualizaciones en curso. Salir interrumpirá estas operaciones. ¿Quieres salir de todos modos?", "Download, installazioni o aggiornamenti in corso. Uscire interromperà queste operazioni. Vuoi uscire comunque?", "Há transferências, instalações ou atualizações em curso. Sair interromperá estas operações. Pretende sair mesmo assim?", "Trwa pobieranie, instalowanie lub aktualizowanie. Zamknięcie przerwie te operacje. Czy mimo to chcesz zakończyć?", "Загрузки, установки или обновления ещё выполняются. Выход прервёт эти операции. Всё равно выйти?"]});

Object.assign(dictionary,{"ZIP-Dateien hier ablegen":["Drop ZIP files here","Déposez les ZIP ici","Suelta los ZIP aquí","Trascina qui i file ZIP","Solte os ZIP aqui","Upuść pliki ZIP tutaj","Перетащите ZIP сюда"]});

Object.assign(dictionary,{"Hub":["Hub","Hub","Hub","Hub","Hub","Hub","Хаб"],"Web":["Web","Web","Web","Web","Web","WWW","Веб"]});

Object.assign(dictionary,{
  "Addon-Presets": [
    "Addon presets",
    "Préréglages d’addons",
    "Ajustes de addons",
    "Preset addon",
    "Predefinições de addons",
    "Zestawy dodatków",
    "Наборы аддонов"
  ],
  "Backups": [
    "Backups",
    "Sauvegardes",
    "Copias de seguridad",
    "Backup",
    "Cópias de segurança",
    "Kopie zapasowe",
    "Резервные копии"
  ],
  "Automatische Updates": [
    "Automatic updates",
    "Mises à jour automatiques",
    "Actualizaciones automáticas",
    "Aggiornamenti automatici",
    "Atualizações automáticas",
    "Automatyczne aktualizacje",
    "Автообновления"
  ],
  "Import und Export": [
    "Import and export",
    "Import et export",
    "Importar y exportar",
    "Importa ed esporta",
    "Importar e exportar",
    "Import i eksport",
    "Импорт и экспорт"
  ],
  "Importieren": [
    "Import",
    "Importer",
    "Importar",
    "Importa",
    "Importar",
    "Importuj",
    "Импортировать"
  ],
  "Exportieren": [
    "Export",
    "Exporter",
    "Exportar",
    "Esporta",
    "Exportar",
    "Eksportuj",
    "Экспортировать"
  ],
  "Anwenden": [
    "Apply",
    "Appliquer",
    "Aplicar",
    "Applica",
    "Aplicar",
    "Zastosuj",
    "Применить"
  ],
  "Bezeichnung": [
    "Name",
    "Nom",
    "Nombre",
    "Nome",
    "Nome",
    "Nazwa",
    "Название"
  ],
  "Wiederherstellen": [
    "Restore",
    "Restaurer",
    "Restaurar",
    "Ripristina",
    "Restaurar",
    "Przywróć",
    "Восстановить"
  ],
  "Charaktere": [
    "Characters",
    "Personnages",
    "Personajes",
    "Personaggi",
    "Personagens",
    "Postacie",
    "Персонажи"
  ],
  "Nach dem Ausloggen neu einlesen.": [
    "Rescan after logout.",
    "Relancez l’analyse après déconnexion.",
    "Vuelve a escanear al salir.",
    "Ripeti la scansione dopo la disconnessione.",
    "Volte a analisar após sair.",
    "Skanuj ponownie po wylogowaniu.",
    "Обновите после выхода из игры."
  ],
  "WoW schließen": [
    "Close WoW",
    "Fermez WoW",
    "Cierra WoW",
    "Chiudi WoW",
    "Feche o WoW",
    "Zamknij WoW",
    "Закройте WoW"
  ],
  "Weekly Tracker": [
    "Weekly tracker",
    "Suivi hebdomadaire",
    "Seguimiento semanal",
    "Attività settimanali",
    "Registo semanal",
    "Cele tygodniowe",
    "Задачи недели"
  ],
  "Event-Kalender": [
    "Event calendar",
    "Calendrier des événements",
    "Calendario de eventos",
    "Calendario eventi",
    "Calendário de eventos",
    "Kalendarz wydarzeń",
    "Календарь событий"
  ],
  "Talentplaner": [
    "Talent planner",
    "Planificateur de talents",
    "Planificador de talentos",
    "Pianificatore talenti",
    "Planeador de talentos",
    "Planer talentów",
    "Планировщик талантов"
  ],
  "Talente und Importcode": [
    "Talents and import code",
    "Talents et code d’importation",
    "Talentos y código de importación",
    "Talenti e codice di importazione",
    "Talentos e código de importação",
    "Talenty i kod importu",
    "Таланты и код импорта"
  ],
  "Auktionshaus": [
    "Auction house",
    "Hôtel des ventes",
    "Casa de subastas",
    "Casa d’aste",
    "Casa de leilões",
    "Dom aukcyjny",
    "Аукцион"
  ],
  "Loot Browser": [
    "Loot browser",
    "Butin",
    "Botín",
    "Bottino",
    "Saque",
    "Łupy",
    "Добыча"
  ],
  "Vergleichen": [
    "Compare",
    "Comparer",
    "Comparar",
    "Confronta",
    "Comparar",
    "Porównaj",
    "Сравнить"
  ],
  "Ungelesen": [
    "Unread",
    "Non lus",
    "Sin leer",
    "Da leggere",
    "Por ler",
    "Nieprzeczytane",
    "Непрочитанное"
  ],
  "Favoriten": [
    "Favorites",
    "Favoris",
    "Favoritos",
    "Preferiti",
    "Favoritos",
    "Ulubione",
    "Избранное"
  ],
  "Wegpunkte": [
    "Waypoints",
    "Repères",
    "Puntos de ruta",
    "Punti di percorso",
    "Pontos de rota",
    "Punkty trasy",
    "Метки"
  ],
  "Gegenstand-ID": [
    "Item ID",
    "ID d’objet",
    "ID de objeto",
    "ID oggetto",
    "ID de item",
    "ID przedmiotu",
    "ID предмета"
  ],
  "Realm-Verbund-ID": [
    "Connected realm ID",
    "ID de royaume connecté",
    "ID de reino conectado",
    "ID reame connesso",
    "ID de reino conectado",
    "ID połączonego serwera",
    "ID группы миров"
  ],
  "Boss-ID": [
    "Boss ID",
    "ID de boss",
    "ID del jefe",
    "ID boss",
    "ID de chefe",
    "ID bossa",
    "ID босса"
  ],
  "Realm-Kürzel": [
    "Realm slug",
    "Identifiant du royaume",
    "Identificador del reino",
    "Codice reame",
    "Código do reino",
    "Kod serwera",
    "Код мира"
  ],
  "Punkte": [
    "Points",
    "Points",
    "Puntos",
    "Punti",
    "Pontos",
    "Punkty",
    "Очки"
  ]
});

Object.assign(dictionary,{
  "API-Status": [
    "API status",
    "État des API",
    "Estado de API",
    "Stato API",
    "Estado das API",
    "Stan API",
    "Состояние API"
  ],
  "Erreichbar": [
    "Online",
    "Accessible",
    "En línea",
    "Online",
    "Disponível",
    "Dostępne",
    "Доступно"
  ],
  "Nicht erreichbar": [
    "Unavailable",
    "Inaccessible",
    "No disponible",
    "Non disponibile",
    "Indisponível",
    "Niedostępne",
    "Недоступно"
  ],
  "Konfiguriert": [
    "Configured",
    "Configuré",
    "Configurado",
    "Configurato",
    "Configurado",
    "Skonfigurowano",
    "Настроено"
  ],
  "Zugangsdaten fehlen": [
    "Missing credentials",
    "Identifiants manquants",
    "Faltan credenciales",
    "Credenziali mancanti",
    "Faltam credenciais",
    "Brak danych logowania",
    "Нет учётных данных"
  ],
  "Worker aktualisieren": [
    "Update worker",
    "Mettre à jour le Worker",
    "Actualizar Worker",
    "Aggiorna Worker",
    "Atualizar Worker",
    "Zaktualizuj Worker",
    "Обновите Worker"
  ],
  "Routen verfügbar": [
    "Routes available",
    "Routes disponibles",
    "Rutas disponibles",
    "Percorsi disponibili",
    "Rotas disponíveis",
    "Dostępne trasy",
    "Маршруты доступны"
  ],
  "Spieler-Login und Live-Daten separat prüfen.": [
    "Check player login and live data separately.",
    "Vérifier séparément la connexion du joueur et les données en direct.",
    "Comprueba el inicio de sesión y los datos en vivo por separado.",
    "Verifica separatamente accesso e dati in tempo reale.",
    "Verifique o início de sessão e os dados em tempo real separadamente.",
    "Sprawdź osobno logowanie gracza i dane na żywo.",
    "Отдельно проверьте вход игрока и актуальные данные."
  ],
  "Heldentalente": [
    "Hero talents",
    "Talents héroïques",
    "Talentos heroicos",
    "Talenti eroici",
    "Talentos heroicos",
    "Talenty bohatera",
    "Героические таланты"
  ],
  "Kostenlos": [
    "Free",
    "Gratuit",
    "Gratis",
    "Gratuito",
    "Grátis",
    "Bezpłatne",
    "Бесплатно"
  ],
  "Freie Planung": [
    "Free planning",
    "Planification libre",
    "Planificación libre",
    "Pianificazione libera",
    "Planeamento livre",
    "Planowanie dowolne",
    "Свободный план"
  ],
  "Punktelimit erreicht": [
    "Point cap reached",
    "Limite de points atteinte",
    "Límite de puntos alcanzado",
    "Limite punti raggiunto",
    "Limite de pontos atingido",
    "Osiągnięto limit punktów",
    "Лимит очков исчерпан"
  ],
  "Mehr Punkte im oberen Bereich nötig": [
    "Spend more points in earlier rows",
    "Dépensez plus de points dans les rangées précédentes",
    "Gasta más puntos en las filas anteriores",
    "Spendi più punti nelle righe precedenti",
    "Gaste mais pontos nas filas anteriores",
    "Wydaj więcej punktów w poprzednich rzędach",
    "Потратьте больше очков в верхних рядах"
  ],
  "Voraussetzung fehlt": [
    "Prerequisite missing",
    "Prérequis manquant",
    "Falta un requisito",
    "Requisito mancante",
    "Falta um requisito",
    "Brak wymaganego talentu",
    "Не выполнено условие"
  ],
  "Ungültiger Build": [
    "Invalid build",
    "Configuration invalide",
    "Configuración no válida",
    "Configurazione non valida",
    "Configuração inválida",
    "Nieprawidłowy zestaw",
    "Неверный набор талантов"
  ]
});

Object.assign(dictionary,{
  "Hauptattribute": [
    "Primary stats",
    "Caractéristiques principales",
    "Atributos principales",
    "Attributi primari",
    "Atributos principais",
    "Główne statystyki",
    "Основные характеристики"
  ],
  "Verteidigung": [
    "Defense",
    "Défense",
    "Defensa",
    "Difesa",
    "Defesa",
    "Obrona",
    "Защита"
  ],
  "Nahkampf": [
    "Melee",
    "Corps à corps",
    "Cuerpo a cuerpo",
    "Corpo a corpo",
    "Corpo a corpo",
    "Walka wręcz",
    "Ближний бой"
  ],
  "Fernkampf": [
    "Ranged",
    "À distance",
    "A distancia",
    "A distanza",
    "À distância",
    "Walka dystansowa",
    "Дальний бой"
  ],
  "Zauber": [
    "Spells",
    "Sorts",
    "Hechizos",
    "Incantesimi",
    "Feitiços",
    "Zaklęcia",
    "Заклинания"
  ],
  "Widerstände": [
    "Resistances",
    "Résistances",
    "Resistencias",
    "Resistenze",
    "Resistências",
    "Odporności",
    "Сопротивления"
  ],
  "Weitere Werte": [
    "Other stats",
    "Autres statistiques",
    "Otras estadísticas",
    "Altre statistiche",
    "Outros atributos",
    "Pozostałe statystyki",
    "Другие характеристики"
  ],
  "Weitere": [
    "Other",
    "Autres",
    "Otros",
    "Altro",
    "Outros",
    "Pozostałe",
    "Прочие"
  ]
});
Object.assign(dictionary,{"Talentbäume":["Talent trees","Arbres de talents","Árboles de talentos","Alberi dei talenti","Árvores de talentos","Drzewka talentów","Деревья талантов"]});
Object.assign(dictionary,{
"Dungeon-Bestläufe":["Dungeon best runs","Meilleurs donjons","Mejores mazmorras","Migliori spedizioni","Melhores masmorras","Najlepsze lochy","Лучшие подземелья"],
"In Zeit":["Timed","Dans les temps","A tiempo","In tempo","Dentro do tempo","W czasie","Вовремя"],
"Außerhalb der Zeit":["Over time","Hors délai","Fuera de tiempo","Fuori tempo","Fora do tempo","Po czasie","Вне времени"],
"Mythic+-Wertung":["Mythic+ rating","Cote Mythique+","Índice Mítica+","Punteggio Mitiche+","Pontuação Mítica+","Ocena Mythic+","Рейтинг эпохальных+"],
"Weitere":["Other","Autres","Otros","Altri","Outros","Inne","Другие"],
"Nicht erreichbar":["Unavailable","Indisponible","No disponible","Non disponibile","Indisponível","Niedostępne","Недоступно"]});

Object.assign(dictionary,{"Keine Daten für diese Spielversion":["No data for this game version","Aucune donnée pour cette version du jeu","No hay datos para esta versión del juego","Nessun dato per questa versione del gioco","Sem dados para esta versão do jogo","Brak danych dla tej wersji gry","Нет данных для этой версии игры"]});

Object.assign(dictionary,{"Angezeigte Angebote":["Displayed listings","Offres affichées","Subastas mostradas","Inserzioni mostrate","Ofertas apresentadas","Wyświetlone aukcje","Показанные лоты"]});
Object.assign(dictionary,{
"Regionsweite Handelswaren":["Regional commodities","Composants régionaux","Mercancías regionales","Merci regionali","Mercadorias regionais","Towary regionalne","Региональные товары"],
"Gegenstand oder ID":["Item or ID","Objet ou ID","Objeto o ID","Oggetto o ID","Item ou ID","Przedmiot lub ID","Предмет или ID"],
"Lokaler Preisverlauf":["Local price history","Historique local des prix","Historial local de precios","Cronologia locale prezzi","Histórico local de preços","Lokalna historia cen","Локальная история цен"],
"Noch keine Verlaufsdaten":["Not enough history yet","Historique insuffisant","Historial insuficiente","Cronologia insufficiente","Histórico insuficiente","Brak historii","Недостаточно истории"],
"Allianz":["Alliance","Alliance","Alianza","Alleanza","Aliança","Przymierze","Альянс"],
"Neutral":["Neutral","Neutre","Neutral","Neutrale","Neutro","Neutralny","Нейтральный"]});

Object.assign(dictionary, {"Talentrechner":["Talent calculator","Calculateur de talents","Calculadora de talentos","Calcolatore talenti","Calculadora de talentos","Kalkulator talentów","Калькулятор талантов"],"Talentrechner für Retail – unabhängig vom aktiven Spielprofil.":["Retail talent calculator – independent of the active game profile.","Calculateur de talents Retail, indépendant du profil actif.","Calculadora de talentos de Retail, independiente del perfil activo.","Calcolatore talenti Retail, indipendente dal profilo attivo.","Calculadora de talentos Retail, independente do perfil ativo.","Kalkulator talentów Retail, niezależny od aktywnego profilu.","Калькулятор талантов Retail, независимо от активного профиля."]});

Object.assign(dictionary,{"WoW-Talentcode kopieren": ["Copy WoW talent code", "Copier le code de talents WoW", "Copiar código de talentos de WoW", "Copia codice talenti WoW", "Copiar código de talentos WoW", "Kopiuj kod talentów WoW", "Копировать код талантов WoW"], "WoW-Talentcode": ["WoW talent code", "Code de talents WoW", "Código de talentos de WoW", "Codice talenti WoW", "Código de talentos WoW", "Kod talentów WoW", "Код талантов WoW"], "Talentcode kopiert": ["Talent code copied", "Code de talents copié", "Código de talentos copiado", "Codice talenti copiato", "Código de talentos copiado", "Skopiowano kod talentów", "Код талантов скопирован"], "Talentcode manuell kopieren": ["Copy the talent code manually", "Copiez le code manuellement", "Copia el código manualmente", "Copia il codice manualmente", "Copie o código manualmente", "Skopiuj kod ręcznie", "Скопируйте код вручную"], "Im Spiel: Talente öffnen, Importieren wählen und Code einfügen.": ["In game: open Talents, choose Import and paste the code.", "En jeu : ouvrez les talents, choisissez Importer et collez le code.", "En el juego: abre Talentos, elige Importar y pega el código.", "Nel gioco: apri Talenti, scegli Importa e incolla il codice.", "No jogo: abra Talentos, escolha Importar e cole o código.", "W grze: otwórz talenty, wybierz Importuj i wklej kod.", "В игре: откройте таланты, выберите импорт и вставьте код."], "Kein verifiziertes Ingame-Importformat für Forever verfügbar.": ["No verified in-game import format for Forever.", "Aucun format d’import en jeu vérifié pour Forever.", "No hay un formato de importación verificado para Forever.", "Nessun formato di importazione in gioco verificato per Forever.", "Nenhum formato de importação no jogo verificado para Forever.", "Brak zweryfikowanego formatu importu w grze dla Forever.", "Проверенный формат импорта в игре для Forever отсутствует."]});

// Release 1.8.3
Object.assign(dictionary, {
  "Lotus Connect mit vorkonfigurierter Worker-Adresse; eigene API-Konfiguration bleibt optional.": [
    "Lotus Connect with a preconfigured worker URL; custom API configuration remains optional.",
    "Lotus Connect avec URL Worker préconfigurée ; configuration API personnalisée facultative.",
    "Lotus Connect con URL Worker preconfigurada; configuración API propia opcional.",
    "Lotus Connect con URL Worker preconfigurato; configurazione API personalizzata facoltativa.",
    "Lotus Connect com URL Worker preconfigurado; configuração API própria opcional.",
    "Lotus Connect ze skonfigurowanym adresem Worker; własna konfiguracja API jest opcjonalna.",
    "Lotus Connect с настроенным адресом Worker; собственная конфигурация API необязательна."
  ],
  "Talentbäume, kompakte Statistik- und PvP-Ansichten, Charakterfavoriten und überarbeitete Charakterbilder.": [
    "Talent trees, compact stats and PvP views, character favorites and revised portraits.",
    "Arbres de talents, statistiques et JcJ compacts, favoris et portraits revus.",
    "Árboles de talentos, estadísticas y JcJ compactos, favoritos y retratos revisados.",
    "Alberi dei talenti, statistiche e PvP compatti, preferiti e ritratti rivisti.",
    "Árvores de talentos, estatísticas e JxJ compactos, favoritos e retratos revistos.",
    "Drzewka talentów, kompaktowe statystyki i PvP, ulubione postacie i poprawione portrety.",
    "Деревья талантов, компактные характеристики и PvP, избранные персонажи и обновлённые портреты."
  ],
  "Erfolgsdialoge mit Voraussetzungen, Abschlussstatus und Entfernung doppelter Kriterien; Item-Tooltips mit WoW-Farben.": [
    "Achievement dialogs with criteria, completion status and duplicate removal; item tooltips with WoW colors.",
    "Succès avec critères, état et suppression des doublons ; infobulles aux couleurs de WoW.",
    "Logros con requisitos, estado y eliminación de duplicados; descripciones con colores de WoW.",
    "Imprese con criteri, stato e rimozione duplicati; tooltip con colori di WoW.",
    "Conquistas com critérios, estado e remoção de duplicados; dicas com cores do WoW.",
    "Osiągnięcia z kryteriami, stanem i usuwaniem duplikatów; opisy przedmiotów w kolorach WoW.",
    "Достижения с критериями, статусом и удалением дублей; подсказки в цветах WoW."
  ],
  "Neue Studio-Navigation mit Arsenal, Charakteren, Event-Kalender, Talentrechner, Mythic+ und Warcraft Logs.": [
    "New Studio navigation with Armory, characters, calendar, talent calculator, Mythic+ and Warcraft Logs.",
    "Nouvelle navigation Studio avec armurerie, personnages, calendrier, talents, Mythic+ et Warcraft Logs.",
    "Nueva navegación Studio con armería, personajes, calendario, talentos, Mythic+ y Warcraft Logs.",
    "Nuova navigazione Studio con armeria, personaggi, calendario, talenti, Mythic+ e Warcraft Logs.",
    "Nova navegação Studio com armaria, personagens, calendário, talentos, Mythic+ e Warcraft Logs.",
    "Nowa nawigacja Studio: zbrojownia, postacie, kalendarz, talenty, Mythic+ i Warcraft Logs.",
    "Новая навигация Studio: оружейная, персонажи, календарь, таланты, Mythic+ и Warcraft Logs."
  ],
  "Mythic+ mit Dungeonbildern, Rating, Bestläufen, Zeitstatus und vergangenen Seasons; Warcraft Logs mit überarbeiteter Darstellung und Fehlerdiagnose.": [
    "Mythic+ with dungeon images, rating, best runs, timing and past seasons; revised Warcraft Logs display and diagnostics.",
    "Mythic+ avec images, score, meilleurs parcours, temps et saisons passées ; affichage et diagnostic Warcraft Logs revus.",
    "Mythic+ con imágenes, puntuación, mejores carreras, tiempo y temporadas pasadas; interfaz y diagnóstico de Warcraft Logs revisados.",
    "Mythic+ con immagini, punteggio, migliori run, tempi e stagioni passate; interfaccia e diagnostica Warcraft Logs riviste.",
    "Mythic+ com imagens, pontuação, melhores runs, tempos e temporadas anteriores; interface e diagnóstico Warcraft Logs revistos.",
    "Mythic+ z obrazami, oceną, najlepszymi przejściami, czasem i sezonami; poprawiony widok i diagnostyka Warcraft Logs.",
    "Mythic+ с изображениями, рейтингом, лучшими прохождениями, временем и прошлыми сезонами; обновлены вид и диагностика Warcraft Logs."
  ],
  "Lokale Charakterübersicht mit Inventar, Bank, Ruf, Währungen und Gold; automatische Arsenal-Zuordnung und Icon-Auflösung erweitert.": [
    "Local character dashboard with bags, bank, reputation, currencies and gold; improved automatic Armory matching and icon resolution.",
    "Personnages locaux avec sacs, banque, réputation, monnaies et or ; association armurerie et icônes améliorées.",
    "Personajes locales con bolsas, banco, reputación, monedas y oro; asociación de armería e iconos mejorada.",
    "Personaggi locali con borse, banca, reputazione, valute e oro; associazione armeria e icone migliorate.",
    "Personagens locais com bolsas, banco, reputação, moedas e ouro; associação à armaria e ícones melhorados.",
    "Lokalne postacie z ekwipunkiem, bankiem, reputacją, walutami i złotem; poprawione dopasowanie zbrojowni i ikon.",
    "Локальные персонажи с сумками, банком, репутацией, валютами и золотом; улучшен подбор профиля и значков."
  ],
  "Companion-Installation und Updates im Client; eigenes Addon-Icon und Kurzbeschreibung.": [
    "Companion installation and updates in the client; custom addon icon and description.",
    "Installation et mises à jour Companion dans le client ; icône et description dédiées.",
    "Instalación y actualizaciones de Companion en el cliente; icono y descripción propios.",
    "Installazione e aggiornamenti Companion nel client; icona e descrizione dedicate.",
    "Instalação e atualizações Companion no cliente; ícone e descrição próprios.",
    "Instalacja i aktualizacje Companion w kliencie; własna ikona i opis.",
    "Установка и обновление Companion в клиенте; собственный значок и описание."
  ],
  "Native Talentplanung für Retail und Forever mit Punktevergabe, Voraussetzungen, Tooltips und Speichern/Laden; Retail mit Talentcode-Import und -Export.": [
    "Native Retail and Forever talent planning with points, prerequisites, tooltips and save/load; Retail talent code import/export.",
    "Talents natifs Retail et Forever avec points, prérequis, infobulles et sauvegarde ; import/export de codes Retail.",
    "Talentos nativos Retail y Forever con puntos, requisitos, descripciones y guardado; importación/exportación de códigos Retail.",
    "Talenti nativi Retail e Forever con punti, requisiti, tooltip e salvataggio; import/export codici Retail.",
    "Talentos nativos Retail e Forever com pontos, requisitos, dicas e gravação; importação/exportação de códigos Retail.",
    "Natywny kalkulator Retail i Forever z punktami, wymaganiami, opisami i zapisem; import/eksport kodów Retail.",
    "Нативный калькулятор Retail и Forever с очками, требованиями, подсказками и сохранением; импорт/экспорт кодов Retail."
  ],
  "Booty Bay Broker als eingebettetes Auktionshaus im Hub mit Browser-Fallback.": [
    "Booty Bay Broker embedded in Hub with browser fallback.",
    "Booty Bay Broker intégré au Hub avec ouverture dans le navigateur.",
    "Booty Bay Broker integrado en Hub con alternativa en navegador.",
    "Booty Bay Broker integrato nel Hub con alternativa nel browser.",
    "Booty Bay Broker integrado no Hub com alternativa no navegador.",
    "Booty Bay Broker osadzony w Hub z opcją przeglądarki.",
    "Booty Bay Broker встроен в Hub с возможностью открытия в браузере."
  ],
  "Realm-Auswahl, Kalender, Talentlayout, Hover-Farben, Lokalisierung und Download-Fallbacks überarbeitet; TypeScript-Buildfehler korrigiert.": [
    "Revised realm picker, calendar, talent layout, hover colors, localization and download fallbacks; TypeScript build fixes.",
    "Sélecteur de royaume, calendrier, talents, survol, localisation et téléchargements revus ; corrections TypeScript.",
    "Selector de reino, calendario, talentos, colores, traducciones y descargas revisados; correcciones TypeScript.",
    "Selettore reami, calendario, talenti, colori, traduzioni e download rivisti; correzioni TypeScript.",
    "Seletor de reinos, calendário, talentos, cores, traduções e downloads revistos; correções TypeScript.",
    "Poprawiono wybór serwera, kalendarz, talenty, kolory, tłumaczenia i pobieranie; poprawki TypeScript.",
    "Обновлены выбор мира, календарь, таланты, цвета, локализация и загрузки; исправления TypeScript."
  ],
  "Einzelne Addon-Downloads können trotz gültiger URL oder alternativer Quellen scheitern; manuelle Installation bleibt möglich.": [
    "Some addon downloads may fail despite valid URLs or alternate sources; manual installation remains possible.",
    "Certains téléchargements échouent malgré une URL valide ou des sources alternatives ; installation manuelle possible.",
    "Algunas descargas fallan pese a URL válida o fuentes alternativas; instalación manual posible.",
    "Alcuni download falliscono nonostante URL validi o fonti alternative; installazione manuale possibile.",
    "Alguns downloads falham apesar de URL válido ou fontes alternativas; instalação manual possível.",
    "Niektóre pobrania zawodzą mimo poprawnego URL lub źródeł alternatywnych; możliwa instalacja ręczna.",
    "Некоторые загрузки могут не работать даже с верным URL или альтернативными источниками; возможна ручная установка."
  ],
  "Booty Bay Broker ist eine Webintegration; native Forever- und Classic-Marktdaten sind nicht verfügbar.": [
    "Booty Bay Broker is a web integration; native Forever and Classic market data are unavailable.",
    "Booty Bay Broker est une intégration web ; données natives Forever et Classic indisponibles.",
    "Booty Bay Broker es una integración web; datos nativos Forever y Classic no disponibles.",
    "Booty Bay Broker è un’integrazione web; dati nativi Forever e Classic non disponibili.",
    "Booty Bay Broker é uma integração web; dados nativos Forever e Classic indisponíveis.",
    "Booty Bay Broker to integracja webowa; brak natywnych danych rynku Forever i Classic.",
    "Booty Bay Broker — веб-интеграция; нативные рыночные данные Forever и Classic недоступны."
  ],
  "Companion-Daten sind Momentaufnahmen; Bankdaten erfordern einen Bankbesuch. Fehlende Icons können weiterhin als Platzhalter erscheinen.": [
    "Companion data are snapshots; bank data require opening the bank. Missing icons may still show placeholders.",
    "Données Companion instantanées ; ouvrir la banque pour ses données. Des icônes peuvent manquer.",
    "Datos Companion instantáneos; abrir el banco para sus datos. Pueden faltar iconos.",
    "Dati Companion istantanei; aprire la banca per i dati. Alcune icone possono mancare.",
    "Dados Companion são instantâneos; abrir o banco para os dados. Podem faltar ícones.",
    "Dane Companion to migawki; bank wymaga otwarcia. Brakujące ikony mogą mieć zamienniki.",
    "Данные Companion — снимки; для банка нужно его открыть. Вместо отсутствующих значков возможны заглушки."
  ],
  "Externe Spieldaten können unvollständig oder nicht übersetzt sein; Warcraft Logs und Mythic+ hängen von der API-Verfügbarkeit ab.": [
    "External game data may be incomplete or untranslated; Warcraft Logs and Mythic+ depend on API availability.",
    "Données externes parfois incomplètes ou non traduites ; Warcraft Logs et Mythic+ dépendent des API.",
    "Datos externos incompletos o sin traducir; Warcraft Logs y Mythic+ dependen de las API.",
    "Dati esterni incompleti o non tradotti; Warcraft Logs e Mythic+ dipendono dalle API.",
    "Dados externos incompletos ou não traduzidos; Warcraft Logs e Mythic+ dependem das API.",
    "Dane zewnętrzne mogą być niepełne lub nieprzetłumaczone; Warcraft Logs i Mythic+ zależą od API.",
    "Внешние данные могут быть неполными или без перевода; Warcraft Logs и Mythic+ зависят от API."
  ],
  "Forever-Talentplanung: kein verifizierter Ingame-Importcode; Retail-Importcodes und Layout benötigen weiterhin Live-Tests.": [
    "Forever talents: no verified in-game import code; Retail codes and layout still need live testing.",
    "Talents Forever : aucun code de jeu vérifié ; codes Retail et affichage à tester.",
    "Talentos Forever: sin código de juego verificado; códigos Retail y diseño pendientes de pruebas.",
    "Talenti Forever: nessun codice di gioco verificato; codici Retail e layout da testare.",
    "Talentos Forever: sem código de jogo verificado; códigos Retail e layout por testar.",
    "Talenty Forever: brak zweryfikowanego kodu gry; kody Retail i układ wymagają testów.",
    "Таланты Forever: нет проверенного кода импорта; коды Retail и интерфейс требуют тестов."
  ]
});

const talentLabels: Record<string,string[]> = {"Warrior": ["Krieger", "Guerrier", "Guerrero", "Guerriero", "Guerreiro", "Wojownik", "Воин"], "Paladin": ["Paladin", "Paladin", "Paladín", "Paladino", "Paladino", "Paladyn", "Паладин"], "Hunter": ["Jäger", "Chasseur", "Cazador", "Cacciatore", "Caçador", "Łowca", "Охотник"], "Rogue": ["Schurke", "Voleur", "Pícaro", "Ladro", "Ladino", "Łotrzyk", "Разбойник"], "Priest": ["Priester", "Prêtre", "Sacerdote", "Sacerdote", "Sacerdote", "Kapłan", "Жрец"], "Shaman": ["Schamane", "Chaman", "Chamán", "Sciamano", "Xamã", "Szaman", "Шаман"], "Mage": ["Magier", "Mage", "Mago", "Mago", "Mago", "Mag", "Маг"], "Warlock": ["Hexenmeister", "Démoniste", "Brujo", "Stregone", "Bruxo", "Czarnoksiężnik", "Чернокнижник"], "Druid": ["Druide", "Druide", "Druida", "Druido", "Druida", "Druid", "Друид"], "Death Knight": ["Todesritter", "Chevalier de la mort", "Caballero de la Muerte", "Cavaliere della Morte", "Cavaleiro da Morte", "Rycerz śmierci", "Рыцарь смерти"], "Demon Hunter": ["Dämonenjäger", "Chasseur de démons", "Cazador de demonios", "Cacciatore di demoni", "Caçador de Demônios", "Łowca demonów", "Охотник на демонов"], "Monk": ["Mönch", "Moine", "Monje", "Monaco", "Monge", "Mnich", "Монах"], "Evoker": ["Rufer", "Évocateur", "Evocador", "Evocatore", "Conjurante", "Przywoływacz", "Пробудитель"], "Arms": ["Waffen", "Armes", "Armas", "Armi", "Armas", "Broń", "Оружие"], "Fury": ["Furor", "Fureur", "Furia", "Furia", "Fúria", "Furia", "Неистовство"], "Protection": ["Schutz", "Protection", "Protección", "Protezione", "Proteção", "Ochrona", "Защита"], "Holy": ["Heilig", "Sacré", "Sagrado", "Sacro", "Sagrado", "Świętość", "Свет"], "Retribution": ["Vergeltung", "Vindicte", "Reprensión", "Castigo", "Retribuição", "Odwet", "Воздаяние"], "Beast Mastery": ["Tierherrschaft", "Maîtrise des bêtes", "Bestias", "Affinità Animale", "Domínio das Feras", "Władanie bestiami", "Повелитель зверей"], "Marksmanship": ["Treffsicherheit", "Précision", "Puntería", "Precisione", "Precisão", "Strzelectwo", "Стрельба"], "Survival": ["Überleben", "Survie", "Supervivencia", "Sopravvivenza", "Sobrevivência", "Przetrwanie", "Выживание"], "Assassination": ["Meucheln", "Assassinat", "Asesinato", "Assassinio", "Assassinato", "Zabójstwo", "Ликвидация"], "Combat": ["Kampf", "Combat", "Combate", "Combattimento", "Combate", "Walka", "Бой"], "Subtlety": ["Täuschung", "Finesse", "Sutileza", "Scaltrezza", "Subterfúgio", "Subtelność", "Скрытность"], "Discipline": ["Disziplin", "Discipline", "Disciplina", "Disciplina", "Disciplina", "Dyscyplina", "Послушание"], "Shadow": ["Schatten", "Ombre", "Sombras", "Ombra", "Sombra", "Cień", "Тьма"], "Elemental": ["Elementar", "Élémentaire", "Elemental", "Elementale", "Elemental", "Żywioły", "Стихии"], "Enhancement": ["Verstärkung", "Amélioration", "Mejora", "Potenziamento", "Aperfeiçoamento", "Wzmocnienie", "Совершенствование"], "Restoration": ["Wiederherstellung", "Restauration", "Restauración", "Rigenerazione", "Restauração", "Przywracanie", "Исцеление"], "Arcane": ["Arkan", "Arcanes", "Arcano", "Arcano", "Arcano", "Magia tajemna", "Тайная магия"], "Fire": ["Feuer", "Feu", "Fuego", "Fuoco", "Fogo", "Ogień", "Огонь"], "Frost": ["Frost", "Givre", "Escarcha", "Gelo", "Gélido", "Mróz", "Лёд"], "Affliction": ["Gebrechen", "Affliction", "Aflicción", "Afflizione", "Suplício", "Cierpienie", "Колдовство"], "Demonology": ["Dämonologie", "Démonologie", "Demonología", "Demonologia", "Demonologia", "Demonologia", "Демонология"], "Destruction": ["Zerstörung", "Destruction", "Destrucción", "Distruzione", "Destruição", "Zniszczenie", "Разрушение"], "Balance": ["Gleichgewicht", "Équilibre", "Equilibrio", "Equilibrio", "Equilíbrio", "Równowaga", "Баланс"], "Feral": ["Wildheit", "Farouche", "Feral", "Aggressore Ferino", "Feral", "Dzikość", "Сила зверя"], "Guardian": ["Wächter", "Gardien", "Guardián", "Guardiano", "Guardião", "Strażnik", "Страж"], "Outlaw": ["Gesetzlosigkeit", "Hors-la-loi", "Forajido", "Fuorilegge", "Fora da Lei", "Banita", "Головорез"], "Blood": ["Blut", "Sang", "Sangre", "Sangue", "Sangue", "Krew", "Кровь"], "Unholy": ["Unheilig", "Impie", "Profano", "Empietà", "Profano", "Nieświętość", "Нечестивость"], "Havoc": ["Verwüstung", "Dévastation", "Devastación", "Rovina", "Devastação", "Spustoszenie", "Истребление"], "Vengeance": ["Rachsucht", "Vengeance", "Venganza", "Vendetta", "Vingança", "Zemsta", "Месть"], "Brewmaster": ["Braumeister", "Maître brasseur", "Maestro cervecero", "Mastro Birraio", "Mestre Cervejeiro", "Mistrz piwowarstwa", "Хмелевар"], "Mistweaver": ["Nebelwirker", "Tisse-brume", "Tejedor de niebla", "Misticismo", "Tecelão da Névoa", "Tkacz mgieł", "Ткач туманов"], "Windwalker": ["Windläufer", "Marche-vent", "Viajero del viento", "Impeto", "Andarilho do Vento", "Wędrowiec wiatru", "Танцующий с ветром"], "Devastation": ["Verheerung", "Dévastation", "Devastación", "Devastazione", "Devastação", "Spustoszenie", "Опустошение"], "Preservation": ["Bewahrung", "Préservation", "Preservación", "Conservazione", "Preservação", "Zachowanie", "Хранитель"], "Augmentation": ["Verstärkung", "Augmentation", "Aumento", "Accrescimento", "Aprimoramento", "Wzmocnienie", "Насыщение"], "Shadow Magic": ["Schatten", "Ombre", "Sombras", "Ombra", "Sombra", "Cień", "Тьма"], "Elemental Combat": ["Elementar", "Élémentaire", "Elemental", "Elementale", "Elemental", "Żywioły", "Стихии"], "Feral Combat": ["Wildheit", "Farouche", "Feral", "Aggressore Ferino", "Feral", "Dzikość", "Сила зверя"]};
export function talentLabel(language:string,name:string){return talentLabels[name]?.[["de","fr","es","it","pt","pl","ru"].indexOf(language)] || name;}

for (const [key, values] of Object.entries(uiLocales)) {
  const previous = dictionary[key] || [];
  dictionary[key] = Array.from({length: 7}, (_, i) => values[i]?.trim() ? values[i] : previous[i] || "");
}

Object.assign(dictionary,{"Hasserfüllt": ["Hated", "Haï", "Odiado", "Odiato", "Odiado", "Znienawidzony", "Ненависть"], "Feindselig": ["Hostile", "Hostile", "Hostil", "Ostile", "Hostil", "Wrogi", "Враждебность"], "Unfreundlich": ["Unfriendly", "Inamical", "Adverso", "Ostile moderato", "Ignorado", "Nieprzyjazny", "Неприязнь"], "Neutral": ["Neutral", "Neutre", "Neutral", "Neutrale", "Neutro", "Neutralny", "Равнодушие"], "Freundlich": ["Friendly", "Amical", "Amistoso", "Amichevole", "Respeitado", "Przyjazny", "Дружелюбие"], "Wohlwollend": ["Honored", "Honoré", "Honorable", "Onorato", "Honrado", "Szanowany", "Уважение"], "Respektvoll": ["Revered", "Révéré", "Venerado", "Riverito", "Reverenciado", "Czczony", "Почтение"], "Ehrfürchtig": ["Exalted", "Exalté", "Exaltado", "Osannato", "Exaltado", "Wywyższony", "Превознесение"]});

// Release 1.8.4
Object.assign(dictionary, {
  "Einheitliches Designsystem für Pop-ups, Menüs, Buttons und Studio; Klickanimationen und Pillenform korrigiert.": [
    "Unified design system for pop-ups, menus, buttons and Studio; press animations and pill shapes fixed.",
    "Design unifié des fenêtres, menus, boutons et du Studio ; animations et formes corrigées.",
    "Diseño unificado de ventanas, menús, botones y Studio; animaciones y formas corregidas.",
    "Design uniforme per finestre, menu, pulsanti e Studio; animazioni e forme corrette.",
    "Design unificado de janelas, menus, botões e Studio; animações e formas corrigidas.",
    "Spójny wygląd okien, menu, przycisków i Studio; poprawione animacje i kształty.",
    "Единый дизайн окон, меню, кнопок и Studio; исправлены анимации и формы."
  ],
  "Neues optionales Azeroth-Theme im Stil des WoW-Interfaces.": [
    "New optional Azeroth theme inspired by the WoW interface.",
    "Nouveau thème Azeroth facultatif inspiré de WoW.",
    "Nuevo tema opcional Azeroth inspirado en WoW.",
    "Nuovo tema Azeroth opzionale ispirato a WoW.",
    "Novo tema opcional Azeroth inspirado em WoW.",
    "Nowy opcjonalny motyw Azeroth inspirowany WoW.",
    "Новая необязательная тема Azeroth в стиле WoW."
  ],
  "Mehrere eigene Charaktere lokal speichern, wechseln und löschen; vollständige Namen, Porträts und Rassen-Icons.": [
    "Save, switch and remove multiple local characters; full names, portraits and race icons.",
    "Enregistrement, sélection et suppression de personnages locaux ; noms complets, portraits et icônes de race.",
    "Guardar, cambiar y eliminar personajes locales; nombres completos, retratos e iconos de raza.",
    "Salvataggio, selezione e rimozione dei personaggi locali; nomi completi, ritratti e icone razziali.",
    "Guardar, alternar e remover personagens locais; nomes completos, retratos e ícones de raça.",
    "Zapisywanie, przełączanie i usuwanie lokalnych postaci; pełne imiona, portrety i ikony ras.",
    "Сохранение, переключение и удаление локальных персонажей; полные имена, портреты и значки рас."
  ],
  "Kompaktes Inventar und Bank mit Icons und WoW-Tooltips; Gold, Silber, Kupfer und Rufstufen mit Fortschritt.": [
    "Compact inventory and bank with icons and WoW tooltips; gold, silver, copper and reputation standings with progress.",
    "Inventaire et banque compacts avec icônes et infobulles WoW ; or, argent, cuivre et réputation avec progression.",
    "Inventario y banco compactos con iconos y tooltips de WoW; oro, plata, cobre y reputación con progreso.",
    "Inventario e banca compatti con icone e tooltip WoW; oro, argento, rame e reputazione con progressi.",
    "Inventário e banco compactos com ícones e tooltips WoW; ouro, prata, cobre e reputação com progresso.",
    "Kompaktowy ekwipunek i bank z ikonami i dymkami WoW; złoto, srebro, miedź i postęp reputacji.",
    "Компактные сумки и банк со значками и подсказками WoW; золото, серебро, медь и прогресс репутации."
  ],
  "Kompakter Profilkopf, automatische Arsenal-Zuordnung, Erfolgssuche und Berufsfortschritt.": [
    "Compact profile header, automatic armory matching, achievement search and profession progress.",
    "Profil compact, association automatique à l’armurerie, recherche de hauts faits et progression des métiers.",
    "Perfil compacto, vinculación automática a la armería, búsqueda de logros y progreso de profesiones.",
    "Profilo compatto, collegamento automatico all’armeria, ricerca imprese e progresso professioni.",
    "Perfil compacto, associação automática ao arsenal, pesquisa de conquistas e progresso de profissões.",
    "Kompaktowy profil, automatyczne powiązanie ze zbrojownią, wyszukiwanie osiągnięć i postęp profesji.",
    "Компактный профиль, автоматическая привязка к оружейной, поиск достижений и прогресс профессий."
  ],
  "Retail und Forever: native Talentbäume, Rang-Tooltips, Wahlknoten, Voraussetzungen und Build-Statistiken mit Talent-Icons.": [
    "Retail and Forever: native talent trees, rank tooltips, choice nodes, prerequisites and build stats with talent icons.",
    "Retail et Forever : arbres natifs, infobulles de rang, choix, prérequis et statistiques avec icônes.",
    "Retail y Forever: árboles nativos, tooltips por rango, nodos de elección, requisitos y estadísticas con iconos.",
    "Retail e Forever: alberi nativi, tooltip per grado, nodi di scelta, requisiti e statistiche con icone.",
    "Retail e Forever: árvores nativas, tooltips por nível, escolhas, requisitos e estatísticas com ícones.",
    "Retail i Forever: natywne drzewka, opisy rang, węzły wyboru, wymagania i statystyki z ikonami.",
    "Retail и Forever: встроенные деревья, подсказки рангов, узлы выбора, требования и статистика со значками."
  ],
  "Talentübersetzungen werden ohne Hover geladen; freie Planung und Speicher-/Ladeaktionen entfernt.": [
    "Talent translations load without hovering; free planning and save/load actions removed.",
    "Traductions chargées sans survol ; planification libre et actions de sauvegarde/chargement supprimées.",
    "Traducciones sin pasar el ratón; eliminadas la planificación libre y las acciones de guardar/cargar.",
    "Traduzioni senza passaggio del mouse; rimossi pianificazione libera e salvataggio/caricamento.",
    "Traduções sem passar o rato; removidos planeamento livre e ações de guardar/carregar.",
    "Tłumaczenia bez najeżdżania; usunięto swobodne planowanie i zapis/odczyt.",
    "Переводы без наведения; удалены свободное планирование и сохранение/загрузка."
  ],
  "Event-Kalender vereinfacht; Battle.net OAuth aus der Charakteransicht entfernt; Mythic+ und Warcraft Logs bleiben separate Bereiche.": [
    "Simplified event calendar; Battle.net OAuth removed from character view; Mythic+ and Warcraft Logs remain separate.",
    "Calendrier simplifié ; OAuth Battle.net retiré des personnages ; Mythic+ et Warcraft Logs restent séparés.",
    "Calendario simplificado; OAuth de Battle.net eliminado de personajes; Mythic+ y Warcraft Logs separados.",
    "Calendario semplificato; OAuth Battle.net rimosso dai personaggi; Mythic+ e Warcraft Logs separati.",
    "Calendário simplificado; OAuth Battle.net removido dos personagens; Mythic+ e Warcraft Logs separados.",
    "Uproszczony kalendarz; usunięto OAuth Battle.net z postaci; Mythic+ i Warcraft Logs pozostają osobno.",
    "Упрощён календарь; OAuth Battle.net удалён из персонажей; Mythic+ и Warcraft Logs остаются отдельно."
  ],
  "Addon-Zählung an die Bibliotheksliste angepasst; aktive und gesamte Addons statt lokal und verwaltet.": [
    "Addon counts aligned with the library list; enabled and total addons replace local and managed.",
    "Comptage aligné sur la bibliothèque ; addons actifs et totaux remplacent locaux et gérés.",
    "Recuento alineado con la biblioteca; activos y totales sustituyen locales y gestionados.",
    "Conteggio allineato alla libreria; attivi e totali al posto di locali e gestiti.",
    "Contagem alinhada à biblioteca; ativos e totais substituem locais e geridos.",
    "Licznik zgodny z biblioteką; aktywne i wszystkie zamiast lokalnych i zarządzanych.",
    "Счётчик согласован с библиотекой; активные и все вместо локальных и управляемых."
  ]
});

Object.assign(dictionary,{"Talent-Reihenfolge":["Talent order","Ordre des talents","Orden de talentos","Ordine dei talenti","Ordem dos talentos","Kolejność talentów","Порядок талантов"],"Noch keine Talentpunkte vergeben.":["No talent points assigned yet.","Aucun point de talent attribué.","Aún no se han asignado puntos de talento.","Nessun punto talento assegnato.","Nenhum ponto de talento atribuído.","Nie przydzielono punktów talentów.","Очки талантов ещё не распределены."],"Importierte Punkte: ursprüngliche Reihenfolge unbekannt.":["Imported points: original order unknown.","Points importés : ordre initial inconnu.","Puntos importados: orden original desconocido.","Punti importati: ordine originale sconosciuto.","Pontos importados: ordem original desconhecida.","Importowane punkty: pierwotna kolejność nieznana.","Импортированные очки: исходный порядок неизвестен."]});

// Release 1.8.5
Object.assign(dictionary, {
  "Kompakte, einheitliche Menüs, Dialoge, Suchfelder und Auswahlzustände; Light Mode und Theme-Farben überarbeitet.": [
    "Compact, unified menus, dialogs, search fields and selection states; improved light mode and theme colors.",
    "Menus, fenêtres, recherches et sélections uniformisés ; mode clair et couleurs améliorés.",
    "Menús, diálogos, búsquedas y selección unificados; mejoras del modo claro y colores.",
    "Menu, finestre, ricerca e selezione uniformati; modalità chiara e colori migliorati.",
    "Menus, diálogos, buscas e seleção unificados; modo claro e cores melhorados.",
    "Ujednolicone menu, okna, wyszukiwanie i zaznaczenie; poprawiony jasny motyw i kolory.",
    "Единые меню, окна, поиск и выделение; улучшены светлая тема и цвета."
  ],
  "Favoriten mit Fraktionsfilter, Drag-and-drop, Region, Realm beziehungsweise Ruleset und aktiver Spezialisierung.": [
    "Favorites with faction filter, drag and drop, region, realm or ruleset and active specialization.",
    "Favoris avec filtre de faction, glisser-déposer, région, royaume ou règles et spécialisation active.",
    "Favoritos con filtro de facción, arrastre, región, reino o reglas y especialización activa.",
    "Preferiti con filtro fazione, trascinamento, regione, reame o regole e specializzazione attiva.",
    "Favoritos com filtro de facção, arrastar, região, reino ou regras e especialização ativa.",
    "Ulubione z filtrem frakcji, przeciąganiem, regionem, serwerem lub zasadami i aktywną specjalizacją.",
    "Избранное с фильтром фракции, перетаскиванием, регионом, сервером или правилами и активной специализацией."
  ],
  "Transmog-Daten in Tooltips, direkte Wowhead-Links für Items und Erfolge; keine eingebetteten Itemseiten.": [
    "Transmog data in tooltips, direct Wowhead links for items and achievements; no embedded item pages.",
    "Transmogrification dans les infobulles, liens Wowhead directs pour objets et hauts faits ; sans pages intégrées.",
    "Transfiguración en descripciones, enlaces directos a Wowhead para objetos y logros; sin páginas incrustadas.",
    "Trasmogrificazione nei tooltip, link diretti Wowhead per oggetti e imprese; nessuna pagina incorporata.",
    "Transmog nas dicas, links diretos do Wowhead para itens e conquistas; sem páginas incorporadas.",
    "Transmog w podpowiedziach, bezpośrednie linki Wowhead do przedmiotów i osiągnięć; bez osadzonych stron.",
    "Трансмогрификация в подсказках, прямые ссылки Wowhead для предметов и достижений; без встроенных страниц."
  ],
  "Klassenicons, kompakte Build-Statistiken und vertikale Talent-Reihenfolge mit angepasster Scrollleiste.": [
    "Class icons, compact build statistics and vertical talent order with themed scrollbar.",
    "Icônes de classe, statistiques compactes et ordre vertical des talents avec barre adaptée.",
    "Iconos de clase, estadísticas compactas y orden vertical de talentos con barra adaptada.",
    "Icone di classe, statistiche compatte e ordine verticale dei talenti con barra adattata.",
    "Ícones de classe, estatísticas compactas e ordem vertical de talentos com barra adaptada.",
    "Ikony klas, kompaktowe statystyki i pionowa kolejność talentów z dopasowanym paskiem przewijania.",
    "Значки классов, компактная статистика и вертикальный порядок талантов с оформленной полосой прокрутки."
  ],
  "Offenes Layout, gemeinsame Werkzeugleisten und überarbeitete Realm-Auswahl; Event-Kalender entfernt.": [
    "Open layout, shared toolbars and revised realm selection; event calendar removed.",
    "Disposition ouverte, barres communes et choix du royaume revu ; calendrier supprimé.",
    "Diseño abierto, barras comunes y selección de reino revisada; calendario eliminado.",
    "Layout aperto, barre comuni e selezione reame rivista; calendario rimosso.",
    "Layout aberto, barras comuns e seleção de reino revisada; calendário removido.",
    "Otwarty układ, wspólne paski i poprawiony wybór serwera; usunięto kalendarz.",
    "Открытая компоновка, общие панели и обновлённый выбор сервера; календарь удалён."
  ],
  "Eigene Charaktere mit gespeicherter Sortierung, Fraktionsfilter, Region und Realm oder Ruleset; kompakte Charakteransicht.": [
    "Own characters with saved order, faction filter, region and realm or ruleset; compact character view.",
    "Personnages personnels avec ordre enregistré, filtre de faction, région et royaume ou règles ; vue compacte.",
    "Personajes propios con orden guardado, filtro de facción, región y reino o reglas; vista compacta.",
    "Personaggi propri con ordine salvato, filtro fazione, regione e reame o regole; vista compatta.",
    "Personagens próprios com ordem salva, filtro de facção, região e reino ou regras; vista compacta.",
    "Własne postacie z zapisaną kolejnością, filtrem frakcji, regionem i serwerem lub zasadami; kompaktowy widok.",
    "Свои персонажи с сохранённым порядком, фильтром фракции, регионом и сервером или правилами; компактный вид."
  ],
  "Sammelupdates, Addon-Zählung und Spielstatus-Anzeige überarbeitet.": [
    "Bulk updates, addon counts and game status display revised.",
    "Mises à jour groupées, comptage des addons et état du jeu revus.",
    "Actualizaciones masivas, recuento de addons y estado del juego revisados.",
    "Aggiornamenti multipli, conteggio addon e stato del gioco rivisti.",
    "Atualizações em massa, contagem de addons e estado do jogo revisados.",
    "Poprawiono zbiorcze aktualizacje, liczniki dodatków i stan gry.",
    "Обновлены массовые обновления, счётчики аддонов и состояние игры."
  ]
});

// Release 1.8.6
Object.assign(dictionary, {
  "Inventar und Bank verwenden denselben Hover- und Fokusstil wie die Ausrüstung.": [
    "Inventory and bank use the same hover and focus style as equipment.",
    "Inventaire et banque utilisent le même style de survol et de focus que l’équipement.",
    "Inventario y banco usan el mismo estilo de interacción y enfoque que el equipo.",
    "Inventario e banca usano lo stesso stile di hover e focus dell’equipaggiamento.",
    "Inventário e banco usam o mesmo estilo de hover e foco do equipamento.",
    "Ekwipunek i bank używają tego samego stylu najechania i fokusu co wyposażenie.",
    "Инвентарь и банк используют тот же стиль наведения и фокуса, что и экипировка."
  ],
  "API-Einstellungen-Button aus Entdecken entfernt; Lotus Connect bleibt unverändert.": [
    "Removed the API settings button from Discover; Lotus Connect is unchanged.",
    "Bouton des paramètres API retiré de Découvrir ; Lotus Connect reste inchangé.",
    "Se eliminó el botón de ajustes API de Descubrir; Lotus Connect no cambia.",
    "Rimosso il pulsante delle impostazioni API da Esplora; Lotus Connect resta invariato.",
    "Botão de configurações da API removido de Descobrir; Lotus Connect permanece inalterado.",
    "Usunięto przycisk ustawień API z Odkrywaj; Lotus Connect bez zmian.",
    "Кнопка настроек API удалена из раздела поиска; Lotus Connect без изменений."
  ]
});

Object.assign(dictionary,{"Alle Talentbäume":["All talent trees","Tous les arbres de talents","Todos los árboles de talentos","Tutti gli alberi dei talenti","Todas as árvores de talentos","Wszystkie drzewka talentów","Все деревья талантов"]});

Object.assign(dictionary,{"Lotus Companion erfasst Charakterdaten im Spiel, damit Lotus Inventar, Bank, Währungen und weitere Daten anzeigen kann.": ["Lotus Companion captures character data in game so Lotus can display inventory, bank, currencies and more.", "Lotus Companion collecte les données du personnage en jeu pour afficher son inventaire, sa banque, ses monnaies et plus.", "Lotus Companion recopila datos del personaje en el juego para mostrar inventario, banco, monedas y más.", "Lotus Companion raccoglie i dati del personaggio in gioco per mostrare inventario, banca, valute e altro.", "Lotus Companion recolhe dados do personagem no jogo para mostrar inventário, banco, moedas e mais.", "Lotus Companion zbiera dane postaci w grze, aby wyświetlać ekwipunek, bank, waluty i inne dane.", "Lotus Companion собирает данные персонажа в игре для отображения инвентаря, банка, валют и других данных."]});

Object.assign(dictionary,{"Nur für Midnight Season 2 und Runs innerhalb des Zeitlimits.": ["Only for Midnight Season 2 and timed runs.", "Uniquement pour Midnight saison 2 et les runs dans le temps.", "Solo para Midnight temporada 2 y runs a tiempo.", "Solo per Midnight stagione 2 e run in tempo.", "Apenas para Midnight temporada 2 e runs no tempo.", "Tylko Midnight sezon 2 i ukończenia w czasie.", "Только для сезона 2 Midnight и прохождений вовремя."], "Zeitbonus (%)": ["Time bonus (%)", "Bonus de temps (%)", "Bonificación de tiempo (%)", "Bonus tempo (%)", "Bônus de tempo (%)", "Premia czasowa (%)", "Бонус времени (%)"], "Zielwertung": ["Target rating", "Score cible", "Puntuación objetivo", "Punteggio obiettivo", "Pontuação alvo", "Docelowy wynik", "Целевой рейтинг"], "Acht Dungeon-Bestwertungen erforderlich.": ["Eight dungeon best scores required.", "Huit meilleurs scores de donjon requis.", "Se requieren ocho mejores puntuaciones de mazmorra.", "Servono otto punteggi migliori dei dungeon.", "São necessárias oito melhores pontuações de masmorra.", "Wymagane osiem najlepszych wyników lochów.", "Требуются восемь лучших результатов подземелий."]});

Object.assign(dictionary,{"Maximale Keystonestufe":["Maximum key level","Niveau de clé maximal","Nivel máximo de piedra","Livello chiave massimo","Nível máximo da chave","Maksymalny poziom klucza","Максимальный уровень ключа"],"Dungeons vermeiden":["Avoid dungeons","Éviter les donjons","Evitar mazmorras","Evita dungeon","Evitar masmorras","Unikaj lochów","Исключить подземелья"],"Ziel unter diesen Bedingungen nicht erreichbar.":["Target unreachable under these conditions.","Objectif inaccessible dans ces conditions.","Objetivo inalcanzable en estas condiciones.","Obiettivo irraggiungibile in queste condizioni.","Objetivo inalcançável nestas condições.","Cel nieosiągalny w tych warunkach.","Цель недостижима при этих условиях."]});

Object.assign(dictionary,{"Leere Sockel":["Empty sockets","Châsses vides","Ranuras vacías","Incavi vuoti","Engastes vazios","Puste gniazda","Пустые гнёзда"]});

Object.assign(dictionary,{"Öffentliche Gilden-Logs":["Public guild logs","Journaux publics de guilde","Registros públicos de hermandad","Log pubblici di gilda","Registros públicos de guilda","Publiczne logi gildii","Публичные отчёты гильдии"],"Keine öffentlichen Berichte":["No public reports","Aucun rapport public","Sin informes públicos","Nessun rapporto pubblico","Sem relatórios públicos","Brak publicznych raportów","Нет публичных отчётов"],"Gildenabfrage fehlgeschlagen":["Guild request failed","Échec de la requête de guilde","Error al consultar hermandad","Richiesta gilda fallita","Falha na consulta da guilda","Błąd zapytania gildii","Ошибка запроса гильдии"],"Gilde":["Guild","Guilde","Hermandad","Gilda","Guilda","Gildia","Гильдия"]});

Object.assign(dictionary,{"Möglicherweise fehlende Verzauberungen":["Possibly missing enchants","Enchantements potentiellement manquants","Posibles encantamientos ausentes","Incantamenti potenzialmente mancanti","Possíveis encantamentos ausentes","Potencjalnie brakujące zaklęcia","Возможно отсутствующие чары"]});

Object.assign(dictionary,{"Zauber-Timeline":["Cast timeline","Chronologie des sorts","Cronología de hechizos","Cronologia incantesimi","Linha temporal de feitiços","Oś czasu zaklęć","Хронология заклинаний"],"Laden":["Load","Charger","Cargar","Carica","Carregar","Wczytaj","Загрузить"],"Anfrage fehlgeschlagen":["Request failed","Échec de la requête","Error de solicitud","Richiesta fallita","Falha na solicitação","Błąd żądania","Ошибка запроса"],"Unvollständige Ereignisdaten":["Incomplete event data","Données événementielles incomplètes","Datos de eventos incompletos","Dati eventi incompleti","Dados de eventos incompletos","Niepełne dane zdarzeń","Неполные данные событий"]});
Object.assign(dictionary,{
"Lotus Companion einrichten":["Set up Lotus Companion","Configurer Lotus Companion","Configurar Lotus Companion","Configura Lotus Companion","Configurar Lotus Companion","Skonfiguruj Lotus Companion","Настройка Lotus Companion"],
"Das leichtgewichtige Addon arbeitet still im Hintergrund und verbindet WoW mit Lotus Studio.":["The lightweight addon runs quietly in the background and connects WoW to Lotus Studio.","Cette extension légère fonctionne en arrière-plan et relie WoW à Lotus Studio.","El addon ligero funciona en segundo plano y conecta WoW con Lotus Studio.","L’addon leggero funziona in background e collega WoW a Lotus Studio.","O addon leve funciona em segundo plano e liga WoW ao Lotus Studio.","Lekki dodatek działa w tle i łączy WoW z Lotus Studio.","Лёгкое дополнение работает в фоне и связывает WoW с Lotus Studio."],
"Das Addon erfasst keine persönlichen Kontaktdaten oder Zugangsdaten. Spieldaten werden lokal gespeichert.":["The addon collects no personal contact details or login credentials. Game data is stored locally.","L’extension ne collecte ni coordonnées personnelles ni identifiants. Les données de jeu sont stockées localement.","El addon no recopila datos de contacto personales ni credenciales. Los datos del juego se guardan localmente.","L’addon non raccoglie contatti personali né credenziali. I dati di gioco sono salvati localmente.","O addon não recolhe contactos pessoais nem credenciais. Os dados do jogo são guardados localmente.","Dodatek nie zbiera danych kontaktowych ani danych logowania. Dane gry są zapisywane lokalnie.","Дополнение не собирает личные контактные данные или данные для входа. Игровые данные хранятся локально."],
"Spieldaten nach dem Ausloggen oder /reload neu einlesen.":["Reload game data after logging out or /reload.","Relire les données après déconnexion ou /reload.","Volver a leer los datos tras salir o usar /reload.","Rileggi i dati dopo la disconnessione o /reload.","Recarregar dados após sair ou usar /reload.","Wczytaj dane po wylogowaniu lub /reload.","Перечитать данные после выхода или /reload."]});

Object.assign(dictionary,{"Spieldaten neu einlesen":["Refresh game data","Actualiser les données du jeu","Actualizar datos del juego","Aggiorna dati di gioco","Atualizar dados do jogo","Odśwież dane gry","Обновить игровые данные"]});

Object.assign(dictionary,{"Melde dich mit deinem Charakter in WoW an, logge dich aus und klicke im Studio auf Spieldaten neu einlesen. Der Lotus Companion speichert deine Charaktere automatisch.": ["Log in to WoW with your character, log out, then click Refresh game data in Studio. Lotus Companion saves your characters automatically.", "Connectez-vous à WoW avec votre personnage, déconnectez-vous puis actualisez les données du jeu dans Studio. Lotus Companion enregistre automatiquement vos personnages.", "Entra en WoW con tu personaje, cierra sesión y actualiza los datos del juego en Studio. Lotus Companion guarda tus personajes automáticamente.", "Accedi a WoW con il tuo personaggio, esci e aggiorna i dati di gioco in Studio. Lotus Companion salva automaticamente i tuoi personaggi.", "Entra no WoW com a tua personagem, termina a sessão e atualiza os dados do jogo no Studio. Lotus Companion guarda automaticamente as tuas personagens.", "Zaloguj się do WoW swoją postacią, wyloguj się i odśwież dane gry w Studio. Lotus Companion automatycznie zapisuje postacie.", "Войдите в WoW своим персонажем, выйдите из игры и обновите игровые данные в Studio. Lotus Companion автоматически сохраняет персонажей."]});
Object.assign(dictionary,{"Log öffnen":["Open log","Ouvrir le rapport","Abrir registro","Apri registro","Abrir registro","Otwórz raport","Открыть отчёт"]});

Object.assign(dictionary,{"Alle Zauber":["All spells","Tous les sorts","Todos los hechizos","Tutti gli incantesimi","Todos os feitiços","Wszystkie zaklęcia","Все заклинания"]});

Object.assign(dictionary,{"Eigene": ["Personal", "Personnels", "Propios", "Personali", "Pessoais", "Własne", "Личные"], "Titel des Termins": ["Event title", "Titre de l’événement", "Título del evento", "Titolo evento", "Título do evento", "Tytuł wydarzenia", "Название события"], "Eigene Termine": ["Personal events", "Événements personnels", "Eventos propios", "Eventi personali", "Eventos pessoais", "Własne wydarzenia", "Личные события"], "Bevorstehende Termine": ["Upcoming events", "Événements à venir", "Próximos eventos", "Eventi in programma", "Próximos eventos", "Nadchodzące wydarzenia", "Предстоящие события"]});

Object.assign(dictionary,{"Heutige Termine": ["Today’s events", "Événements du jour", "Eventos de hoy", "Eventi di oggi", "Eventos de hoje", "Dzisiejsze wydarzenia", "Сегодняшние события"], "Termine sortieren": ["Sort events", "Trier les événements", "Ordenar eventos", "Ordina eventi", "Ordenar eventos", "Sortuj wydarzenia", "Сортировать события"], "Aktuelle zuerst": ["Current first", "En cours d’abord", "Actuales primero", "In corso prima", "Atuais primeiro", "Aktualne najpierw", "Текущие сначала"], "Datum aufsteigend": ["Date ascending", "Date croissante", "Fecha ascendente", "Data crescente", "Data crescente", "Data rosnąco", "Дата по возрастанию"], "Datum absteigend": ["Date descending", "Date décroissante", "Fecha descendente", "Data decrescente", "Data decrescente", "Data malejąco", "Дата по убыванию"]});

Object.assign(dictionary,{"Vergangene Termine":["Past events","Événements passés","Eventos pasados","Eventi passati","Eventos passados","Minione wydarzenia","Прошедшие события"]});
