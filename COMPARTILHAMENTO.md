# Crônicas do Éter — Atualização 72: Fichas compartilhadas

## O que foi implementado

1. **Seção Fichas compartilhadas** (botão 🔗 Compartilhadas no topo)
2. **Compartilhar individual** (botão 🔗 em cada ficha da Biblioteca)
3. **Compartilhar múltiplo** (marque "Sel." nas fichas → Compartilhar selecionadas)
4. **Permissões por ficha**: Edição ou Somente visualização
5. **Administração** (📤 Meus compartilhamentos): alternar permissão e revogar
6. **Encerrar sincronização** no destinatário sem apagar a ficha original
7. **Fila offline** de alterações quando sem internet (com Firebase configurado)
8. **Identidade local** automática por dispositivo

## Infraestrutura (obrigatória para tempo real entre celulares diferentes)

A sincronização **em tempo real** usa **Firebase Realtime Database**.

### Configuração (proprietário do projeto / mestre técnico)

1. Crie um projeto em https://console.firebase.google.com
2. Ative **Realtime Database**
3. Em Configurações do app Web, copie: apiKey, authDomain, databaseURL, projectId, appId
4. No Crônicas do Éter: **Biblioteca → ⚙ Sync online** e cole os valores
5. Defina regras de segurança no Firebase (exemplo inicial restritivo a ajustar):

```json
{
  "rules": {
    "ce_shares": {
      "$shareId": {
        ".read": true,
        ".write": true
      }
    }
  }
}
```

**Atenção:** as regras acima são permissivas para testes. Em produção, restrinja por autenticacao e por ownerId/token de convite.

6. Ambos os dispositivos precisam da **mesma** configuração Firebase salva.

### Sem Firebase

- O app **não inventa** nuvem.
- Ainda é possível gerar **códigos de convite** que embutem a ficha (modo local).
- O destinatário aceita o código e vê a ficha em "Compartilhadas".
- Atualizações em tempo real entre aparelhos **não** ocorrem sem Firebase.

## Como testar em dois celulares

1. Configure o mesmo Firebase nos dois.
2. Celular A: Biblioteca → 🔗 numa ficha → escolha permissão → Gerar convite → copie o código.
3. Envie o código (WhatsApp etc.).
4. Celular B: Compartilhadas ou Aceitar código de convite → cole o código.
5. Edite (se permissão de edição) e use "Enviar minhas alterações" / aguarde o listener.
6. Teste múltiplas fichas com permissões diferentes na mesma operação.
7. Revogue só um compartilhamento e confira que os outros seguem ativos.

## Limitações honestas

- Autenticação Firebase Auth completa (login e-mail/Google) **não** foi forçada: identidade é local + códigos de convite. Para produção, recomenda-se adicionar Auth e amarrar regras ao uid.
- Conflitos usam revisão (`rev`) e gravação da ficha completa no push; merge campo a campo fino pode ser expandido depois.
- Estado de **batalha simultânea** continua local por dispositivo; a sincronização foca nos **dados da ficha** (HP/Mana/inventário etc. quando enviados), não no motor de combate completo multiplayer.
- Testes multi-dispositivo reais dependem da sua configuração Firebase e não puderam ser executados neste ambiente de build.

## Preservação

Nenhuma mecânica de combate, evolução, loja ou biblioteca local foi removida. Dados em `m7charlib` / `m7bestiary` / `m7state` permanecem.
