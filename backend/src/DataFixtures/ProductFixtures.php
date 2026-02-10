<?php

namespace App\DataFixtures;

use App\Entity\Product;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;

class ProductFixtures extends Fixture
{
    public function load(ObjectManager $manager): void
    {
        $products = [
            [
                'name' => 'Casque vélo Ville 100 Noir BTWIN',
                'price' => 14.99,
                'description' => 'Casque vélo urbain ajustable par molette.',
                'image' => 'https://contents.mediadecathlon.com/p/145559/k$0a3d9fa04f87d500db763f461e204e73/sq/casque-velo-ville-100-noir.jpg',
                'category' => 'Vélo'
            ],
            [
                'name' => 'Chaussettes vélo 900 Hiver',
                'price' => 9.99,
                'description' => 'Chaussettes chaudes pour vélo par temps froid.',
                'image' => 'https://contents.mediadecathlon.com/p/2384851/k$e96cac8d580fa5e988e2a4808a7f3a31/sq/chaussettes-velo-900-hiver.jpg',
                'category' => 'Vélo'
            ],
            // Ajoute ici les 18 autres produits comme ça
        ];

        foreach ($products as $data) {
            $product = new Product();
            $product->setName($data['name']);
            $product->setPrice($data['price']);
            $product->setDescr($data['description']);
            $product->setImage($data['image']);
            $product->setCat($data['category']);
            $manager->persist($product);
        }

        $manager->flush();
    }
}
