<?php

final class Invoice
{
    public ?Customer $customer = null;

    public int $total = 0;

    public function send($mailer): string
    {
        if ($this->total > 0) {
            $subject = 'Invoice';
        }

        $this->log($subject);

        $mail = new Mail();
        $mail->attach($this);
        $mail->to($this->customer->email);
        $mail->priority('high');

        if ($mail instanceof Mail) {
            $mailer->push($mail);
        }

        return $mail->send();
    }

    public function import(mixed $row): void
    {
        $this->total = $row['total'];
    }

    public function find(int|Customer $ref): string
    {
        return $ref->email;
    }
}

final class Customer
{
    public string $email = '';
}

final class Mail
{
    public function to(string $email): void
    {
    }

    public function priority(int $level): void
    {
    }

    public function send(): bool
    {
        return true;
    }
}
