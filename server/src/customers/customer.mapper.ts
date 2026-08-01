import { Customer } from '../generated/prisma/client.js';
import { CustomerResponseDto } from './dto/customer-response.dto.js';

export class CustomerMapper {
  static toResponse(
    customer: Customer,
  ): CustomerResponseDto {
    return {
      id: customer.id,
      firstName: customer.firstName,
      lastName: customer.lastName,
      email: customer.email,
      phone: customer.phone,
      address: customer.address,
      isActive: customer.isActive,
      createdAt: customer.createdAt,
      updatedAt: customer.updatedAt,
    };
  }

  static toResponseList(
    customers: Customer[],
  ): CustomerResponseDto[] {
    return customers.map(CustomerMapper.toResponse);
  }
}