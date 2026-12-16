#!/usr/bin/env node
import { cli } from './r2.mjs'

await cli('verify', process.argv.slice(2))
