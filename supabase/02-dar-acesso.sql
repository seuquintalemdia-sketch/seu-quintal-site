-- =====================================================================
-- Dá acesso ao painel (/painel) para um usuário da equipe.
--
-- Antes: crie o usuário em Authentication › Users › Add user › Create new user
-- (e-mail + senha, marcando "Auto Confirm User"). Depois troque o e-mail
-- abaixo, se for outro, e rode. Se a pessoa já estava logada no painel,
-- ela precisa sair e entrar de novo para o acesso valer.
-- =====================================================================
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"papel": "admin"}'::jsonb
where email = 'seuquintalemdia@gmail.com';

-- Para conferir quem tem acesso:
select email, raw_app_meta_data ->> 'papel' as papel
from auth.users
order by email;

-- Para TIRAR o acesso de alguém:
-- update auth.users set raw_app_meta_data = raw_app_meta_data - 'papel' where email = 'fulano@exemplo.com';
