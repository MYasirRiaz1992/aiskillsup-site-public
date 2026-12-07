---
id: TLS-0232
title: Text Encryption and Decryption (AES)
slug: text-encryption-and-decryption-aes
description: "Encrypt text with AES and a password you choose, or decrypt it again, all in your browser. The password is never sent anywhere."
category: web-development-tools
subcategory: ""
topics: [encryption, aes, security, password, decrypt]
entities: []
priority: P2
status: published
datePublished: 2026-12-06
dateModified: 2026-12-06
author: muhammad-yasir-riaz
toolType: browser
toolFolder: text-encryption-and-decryption-aes
faq:
  - q: "What does this tool do?"
    a: "It turns plain text into scrambled text with AES, a strong modern cipher, using a password you type. It can also turn the scrambled text back into the original text with the same password."
  - q: "Is my password sent anywhere?"
    a: "No. The password is used only inside your browser to make the key. It is never sent to a server and never saved."
  - q: "What happens if I lose the password?"
    a: "The text cannot be decrypted. There is no way to get the password back, so keep it safe and write it down somewhere only you can reach."
  - q: "What are the salt and IV shown with the result?"
    a: "The salt is a random value used to make the key from your password, and the IV is a random value used to start the encryption. Both are shown with the output because they are needed to decrypt the text later."
  - q: "Why does the same text give a different result each time?"
    a: "A new random salt and IV are made every time you encrypt, so the scrambled text is different each time. That is normal, and every version decrypts back to the same original text with the same password."
---

This tool scrambles text so only a person with the password can read it, and it can unscramble the text again. It uses AES, a strong modern cipher, with a key made from a password you type. Everything runs in your browser, and the password is never sent anywhere.

## Try next

- {{link:TLS-0012}}
- {{link:TLS-0057}}

## How to use

Choose Encrypt text or Decrypt text. For encryption, type your text and a password, then press Encrypt text. The tool shows the encrypted text plus the salt and IV used. For decryption, paste the encrypted text, type the same password, and press Decrypt text. Press Try an example to encrypt the words hello world with the password secret123. Press Copy result to copy the result, or Download result to save it as a text file. Press Clear to start again. Pressing Enter while the password box is active runs the tool, and Escape clears everything.

## The logic

The tool makes a key from your password with PBKDF2, a method that mixes the password with a random salt 100,000 times to make a strong 256 bit key. It then scrambles the text with AES-GCM, a mode that also checks the text has not been changed. A fresh random salt and a fresh random IV are made for every encryption, and both are packed into the output, so the person who decrypts only needs the password and the full output. If the password is wrong, or the text was changed, decryption fails and the tool says so in plain words.

## Worked example

Press Try an example. The tool encrypts the text hello world with the password secret123. The encrypted text is a long base64 string that looks different every time you press the button, because a new salt and IV are made each time. Copy that encrypted text, switch to Decrypt text, paste it, type the password secret123, and press Decrypt text. The result is hello world again. If you type a wrong password, the tool says the password is wrong or the text is damaged.

## What the result means

The encrypted text is your text in scrambled form. Anyone can see it, but no one can read it without the password. The salt and IV are shown because they are part of the output and are needed to decrypt. The bars show the length of your plain text next to the length of the encrypted text, so you can see how much longer the scrambled version is. Keep the password safe. If you lose it, the text cannot be read again.
