Создайте ключ для публичного аккаунта

```bash

ssh-keygen -t ed25519 -C "jmp5sn4jcr-coder@users.noreply.github.com" -f ~/.ssh/id_ed25519_public

```

Скопируйте публичный ключ и добавьте на GitHub

```bash
cat ~/.ssh/id_ed25519_public.pub

```

Создаем конфиг  ~/.ssh/config
notepad ~/.ssh/config

# Аккаунт jmp5sn4jcr-coder (публичный репо)
Host github-public
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519_public
    IdentitiesOnly yes


ПРоверяем

chmod 600 ~/.ssh/config
chmod 600 ~/.ssh/id_ed25519_public
ssh -T git@github-public

Переходим в проект

cd /путь/к/вашему/проекту/my-sites-vite


git remote add public git@github-public:jmp5sn4jcr-coder/my-sites-vite-public.git
git remote -v

 github-public — это псевдоним Host из вашего ~/.ssh/config. SSH видит git@github-public, ищет в конфиге блок Host github-public, подставляет оттуда HostName github.com и IdentityFile ~/.ssh/id_ed25519_public, и подключается к GitHub с нужным ключом.


Пока это пропускаем

Настройте локальную идентичность для этого репозитория
bash
git config --local user.name "jmp5sn4jcr-coder"
git config --local user.email "jmp5sn4jcr-coder@users.noreply.github.com"
git config --local commit.gpgsign false
⚠️ Важно: --local пишет настройки в .git/config этого репозитория. Это значит, что они применятся и к пушам в origin (yaslovar21) тоже. Если для origin вы хотите коммитить под yaslovar21 с GPG-подписью, то лучше не делать эти настройки локально, а вместо этого использовать отдельную рабочую копию для публичного репо (см. «Альтернатива» ниже). Но если вам не критично, что коммиты в приватный репо будут без GPG-подписи и от имени jmp5sn4jcr-coder — можно оставить так.






git checkout -b public-release
git rm -r --cached <имя_папки>
echo "architecture/" >> .gitignore
git add .gitignore
git commit -m "Remove architecture folder from public release"

git ls-files | grep architecture
Ничего не должно вывести (папки нет в индексе). При этом:
ls architecture
Должна показать содержимое — папка на диске на месте.