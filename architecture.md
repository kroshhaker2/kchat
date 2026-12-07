# Session model
- cookie
- token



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
### title
- trim
- min: 1
- max: 100

## message
### content
- trim
- min: 1
- max: 4096