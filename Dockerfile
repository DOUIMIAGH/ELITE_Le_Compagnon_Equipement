FROM node:24-slim AS build

COPY ./front /var/www/html

WORKDIR /var/www/html

RUN npm install

RUN npm run build

FROM php:8.2.0-fpm

RUN apt-get update && \
    apt-get install -y nano

ADD https://github.com/mlocati/docker-php-extension-installer/releases/latest/download/install-php-extensions /usr/local/bin/

RUN curl -sS https://getcomposer.org/installer -o composer-setup.php
RUN php composer-setup.php --install-dir=/usr/local/bin --filename=composer
RUN composer self-update 2.2.18

RUN rm /etc/localtime
RUN ln -s /usr/share/zoneinfo/Europe/Madrid /etc/localtime
RUN "date"

RUN chmod +x /usr/local/bin/install-php-extensions && \
    install-php-extensions  \
        bcmath  \
        bz2  \
        intl  \
        gd  \
        zip  \
        soap  \
        tidy \
        xsl \
        sockets \
        xmlrpc

RUN docker-php-ext-install mysqli pdo pdo_mysql

RUN apt-get update && \
    apt-get install -y git

RUN curl -1sLf 'https://dl.cloudsmith.io/public/symfony/stable/setup.deb.sh' | bash
RUN apt-get install symfony-cli -y

RUN echo 'memory_limit = 2048M' >> /usr/local/etc/php/conf.d/docker-php-memlimit.ini;
RUN echo 'maw_input_vars = 5000' > /usr/local/etc/php/conf.d/docker-php-max-input-vars.ini;

COPY backend /var/www/html/back
RUN cd /var/www/html/back && composer install

RUN curl -fsSL https://deb.nodesource.com/setup_24.x | bash -
RUN apt-get install -y nodejs

COPY --from=build /var/www/html/.next /var/www/html/front/.next
COPY --from=build /var/www/html/node_modules /var/www/html/front/node_modules
COPY --from=build /var/www/html/package.json /var/www/html/front/package.json

RUN apt-get install -y nginx
RUN mkdir -p /etc/nginx/conf.d
COPY ./docker/nginx/default.conf /etc/nginx/sites-available/default

COPY startup.sh /startup.sh
RUN chmod +x /startup.sh

ENTRYPOINT []
CMD ["/startup.sh"]

EXPOSE 80
