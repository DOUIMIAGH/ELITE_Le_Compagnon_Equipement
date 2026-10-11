<?php

namespace App\Tests;

use ApiPlatform\Symfony\Bundle\Test\ApiTestCase;

class ProductTest extends ApiTestCase
{
  public function testGetProductsByCategory(): void
{
    $client = static::createClient();

    $response = $client->request('GET', '/api/products?cat=football');

    $this->assertResponseIsSuccessful();

    $data = $response->toArray();

    $this->assertEquals('Collection', $data['@type']);

    $this->assertEquals(1, $data['totalItems']);

    $this->assertEquals('Football', $data['member'][0]['cat']);

    $this->assertEquals(
        'Chaussure de rugby RS15 Elite Terrain gras',
        $data['member'][0]['name']
    );
}

}
