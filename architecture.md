# Session model

- cookie
- bearer

# Validation rules

## username

- min: 4
- max: 20
- characters: a-z0-9_
- trim
- unique

## nickname

- min: 1
- max: 32
- trim

## password

- min: 12
- max: 128

## chat

**title**=

- trim
- min: 1
- max: 100

## message

**content**

- trim
- min: 1
- max: 4096

# WebSockets

**example**

```json
{
    "type": "message.created",
    "eventId": 10582,
    "chatId": 1234,
    "data": {
        "id": 1234,
        "authorId": 1234,
        "content": "Привет",
        "createdAt": 4341353453434
    }
}
```

**Events**

- message.created
- message.updated
- message.deleted
- chat.updated
- chat.deleted
- message.read
- user.updated
- user.typing
- user.presence
