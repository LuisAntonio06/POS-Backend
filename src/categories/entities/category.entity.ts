import { BaseEntity, Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Product } from "../../products/entities/product.entity";

@Entity()
export class Category extends BaseEntity{
    @PrimaryGeneratedColumn()
    id: number

    @Column({type: 'varchar' , length: 60})
    name: string

    @OneToMany(() => Product, (producto) => producto.category , {cascade: true})
    products: Product[]
};

